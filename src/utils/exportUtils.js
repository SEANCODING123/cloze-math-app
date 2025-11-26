import { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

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
            elements.push(
              new Paragraph({
                children: [
                  new TextRun({
                    text: step.latex, // Exporting raw LaTeX for now
                    font: "Cambria Math", // Suggests math font
                    size: 24,
                  }),
                ],
                spacing: { after: 100 },
                indent: { left: 720 }, // 0.5 inch indent
              })
            );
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
