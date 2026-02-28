import { NextRequest, NextResponse } from 'next/server';

const REPRESENT_API = 'https://represent.opennorth.ca';

export async function GET(request: NextRequest) {
  const postalCode = request.nextUrl.searchParams.get('postalCode');

  if (!postalCode) {
    return NextResponse.json({ error: 'Postal code is required' }, { status: 400 });
  }

  // Normalize: uppercase, remove spaces
  const normalized = postalCode.replace(/\s/g, '').toUpperCase();

  // Validate Canadian postal code format
  if (!/^[A-Z]\d[A-Z]\d[A-Z]\d$/.test(normalized)) {
    return NextResponse.json({ error: 'Invalid Canadian postal code format' }, { status: 400 });
  }

  try {
    // Look up federal representatives for this postal code
    const response = await fetch(
      `${REPRESENT_API}/postcodes/${normalized}/?format=json`,
      { next: { revalidate: 86400 } } // Cache for 24 hours
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: 'Postal code not found. Please check and try again.' }, { status: 404 });
      }
      throw new Error(`Represent API returned ${response.status}`);
    }

    const data = await response.json();

    // Filter for federal MPs only (House of Commons)
    const federalReps = data.representatives_centroid?.filter(
      (rep: any) => rep.elected_office === 'MP'
    ) || data.representatives_centroid?.filter(
      (rep: any) => rep.representative_set_name === 'House of Commons'
    ) || [];

    if (federalReps.length === 0) {
      // Try alternate field names
      const allReps = data.representatives_centroid || data.representatives || [];
      const mp = allReps.find(
        (rep: any) =>
          rep.elected_office === 'MP' ||
          rep.representative_set_name === 'House of Commons' ||
          (rep.district_name && rep.source_url?.includes('parl.ca'))
      );

      if (!mp) {
        return NextResponse.json(
          { error: 'Could not find a federal MP for this postal code. The riding may be vacant.' },
          { status: 404 }
        );
      }

      return NextResponse.json(formatMP(mp));
    }

    return NextResponse.json(formatMP(federalReps[0]));
  } catch (error) {
    console.error('MP lookup error:', error);
    return NextResponse.json(
      { error: 'Unable to look up your MP at this time. Please try again later.' },
      { status: 500 }
    );
  }
}

function formatMP(rep: any) {
  return {
    name: rep.name,
    firstName: rep.first_name || rep.name?.split(' ')[0] || '',
    lastName: rep.last_name || rep.name?.split(' ').slice(1).join(' ') || '',
    party: rep.party_name || '',
    riding: rep.district_name || '',
    email: rep.email || '',
    province: rep.province || '',
    url: rep.url || rep.personal_url || '',
    photoUrl: rep.photo_url || '',
  };
}
