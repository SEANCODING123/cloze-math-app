import { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import { convertLatex2Math } from '@hungknguyen/docx-math-converter';

export const exportToWord = async (problems) => {
  // Create a new Document
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: "Math Worksheet",
          heading: HeadingLevel.HEADING_1,
          spacing: { after: 400 },
        }),
        ...problems.flatMap((p, i) => {
          const elements = [];

          // Problem Header
          elements.push(
            new Paragraph({
              text: `Problem ${i + 1}`,
              heading: HeadingLevel.HEADING_3,
              spacing: { before: 400, after: 200 },
            })
          );

          // Image (if exists)
          if (p.image) {
            // docx needs base64 without the prefix or a buffer.
            // p.image is likely "data:image/png;base64,..."
            const base64Data = p.image.split(',')[1];
            if (base64Data) {
              try {
                elements.push(
                  new Paragraph({
                    children: [
                      new ImageRun({
                        data: Uint8Array.from(atob(base64Data), c => c.charCodeAt(0)),
                        transformation: {
                          width: 300,
                          height: 300, // Aspect ratio might be skewed, ideally we calculate it
                        },
                      }),
                    ],
                  })
                );
              } catch (e) {
                console.error("Failed to add image to docx", e);
              }
            }
          }

          // Steps
          p.steps.forEach(step => {
            try {
              // Convert LaTeX to Math object using docx-math-converter
              const mathObj = convertLatex2Math(step.latex);

              if (mathObj) {
                // Create a paragraph with the math object
                elements.push(
                  new Paragraph({
                    children: [mathObj],
                    spacing: { after: 100 },
                    indent: { left: 720 }, // 0.5 inch indent
                  })
                );
              } else {
                // Fallback to plain text if conversion fails
                elements.push(
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: step.latex,
                        font: "Cambria Math",
                        size: 24,
                      }),
                    ],
                    spacing: { after: 100 },
                    indent: { left: 720 },
                  })
                );
              }
            } catch (error) {
              console.error("Error processing math:", error);
              // Fallback to plain text
              elements.push(
                new Paragraph({
                  children: [
                    new TextRun({
                      text: step.latex,
                      font: "Cambria Math",
                      size: 24,
                    }),
                  ],
                  spacing: { after: 100 },
                  indent: { left: 720 },
                })
              );
            }
          });

          return elements;
        }),
      ],
    }],
  });

  // Generate and save
  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'worksheet.docx');
};
