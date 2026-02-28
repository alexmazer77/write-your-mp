import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { POLICY_CONTEXT, LETTER_SYSTEM_PROMPT } from '@/lib/policy-context';
import { UserInfo, MPInfo } from '@/lib/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userInfo, mpInfo } = body as { userInfo: UserInfo; mpInfo: MPInfo };

    if (!userInfo || !mpInfo) {
      return NextResponse.json({ error: 'User info and MP info are required' }, { status: 400 });
    }

    const today = new Date().toLocaleDateString('en-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const roleDescription = getRoleDescription(userInfo);

    const userPrompt = `Generate a letter to the following Member of Parliament in support of the Small Employer Retirement Plan Tax Credit (SERPTC).

MP DETAILS:
- Name: ${mpInfo.name}
- Riding: ${mpInfo.riding}
- Party: ${mpInfo.party}
- Address: House of Commons, Ottawa, Ontario, K1A 0A6

SENDER DETAILS:
- Name: ${userInfo.firstName} ${userInfo.lastName}
- Title: ${userInfo.title}
- Organization: ${userInfo.organization}
- Role type: ${roleDescription}
- Address: ${userInfo.streetAddress}, ${userInfo.city}, ${userInfo.province} ${userInfo.postalCode}
- Email: ${userInfo.email}

TODAY'S DATE: ${today}

${userInfo.personalNote ? `PERSONAL CONTEXT FROM SENDER (incorporate naturally into the letter): ${userInfo.personalNote}` : ''}

POLICY RESEARCH CONTEXT:
${POLICY_CONTEXT}

Please generate the letter now. Make it compelling, specific, and personal to the sender's professional role. Use concrete facts from the research but make it feel like an authentic letter, not a research summary.`;

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: LETTER_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }],
    });

    const letterContent = message.content
      .filter((block) => block.type === 'text')
      .map((block) => {
        if (block.type === 'text') return block.text;
        return '';
      })
      .join('\n');

    return NextResponse.json({
      letter: letterContent,
      generatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Letter generation error:', error);

    if (error?.status === 401) {
      return NextResponse.json(
        { error: 'API authentication failed. Please check the ANTHROPIC_API_KEY.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate letter. Please try again.' },
      { status: 500 }
    );
  }
}

function getRoleDescription(userInfo: UserInfo): string {
  switch (userInfo.role) {
    case 'advisor':
      return `Benefits / Group Retirement Advisor at ${userInfo.organization}. They work directly with employers on retirement plan decisions and see firsthand the barriers small employers face.`;
    case 'provider':
      return `Workplace Retirement Plan Provider at ${userInfo.organization}. They provide retirement plan solutions and understand the market dynamics and quality improvements in this space.`;
    case 'industry_group':
      return `Representative of ${userInfo.organization}, an industry group/association. They represent the interests of businesses and workers in their sector.`;
    case 'advocacy':
      return `Member of ${userInfo.organization}, an advocacy organization focused on retirement security and/or financial wellbeing.`;
    case 'other':
      return userInfo.roleDescription || `Professional at ${userInfo.organization} who is concerned about retirement coverage in Canada.`;
    default:
      return `Professional at ${userInfo.organization}.`;
  }
}
