import { NextRequest, NextResponse } from 'next/server';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
} from 'docx';

export async function POST(request: NextRequest) {
  try {
    const { letterContent, fileName } = await request.json();

    if (!letterContent) {
      return NextResponse.json({ error: 'Letter content is required' }, { status: 400 });
    }

    // Parse the letter text into paragraphs
    const lines = letterContent.split('\n');
    const paragraphs: Paragraph[] = [];

    for (const line of lines) {
      if (line.trim() === '') {
        paragraphs.push(new Paragraph({ children: [] }));
      } else {
        paragraphs.push(
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: line,
                font: 'Calibri',
                size: 24, // 12pt
              }),
            ],
          })
        );
      }
    }

    const doc = new Document({
      styles: {
        default: {
          document: {
            run: {
              font: 'Calibri',
              size: 24,
            },
          },
        },
      },
      sections: [
        {
          properties: {
            page: {
              size: {
                width: 12240, // US Letter
                height: 15840,
              },
              margin: {
                top: 1440,
                right: 1440,
                bottom: 1440,
                left: 1440,
              },
            },
          },
          children: paragraphs,
        },
      ],
    });

    const buffer = await Packer.toBuffer(doc);
    const uint8 = new Uint8Array(buffer);

    return new NextResponse(uint8, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${fileName || 'letter-to-mp.docx'}"`,
      },
    });
  } catch (error) {
    console.error('DOCX generation error:', error);
    return NextResponse.json({ error: 'Failed to generate document' }, { status: 500 });
  }
}
