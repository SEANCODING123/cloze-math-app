import { mathjax } from 'mathjax-full/js/mathjax.js';
import { TeX } from 'mathjax-full/js/input/tex.js';
import { MathML } from 'mathjax-full/js/input/mathml.js';
import { SerializedMmlVisitor } from 'mathjax-full/js/core/MmlTree/SerializedMmlVisitor.js';
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js';
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js';
import { MathML2OMML } from 'mathml2omml';

// Initialize MathJax
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);

const tex = new TeX({ packages: ['base', 'ams', 'noerrors', 'noundefined'] });
const mml = new MathML();

/**
 * Convert LaTeX to MathML
 * @param {string} latex - LaTeX string
 * @returns {string} MathML string
 */
export function latexToMathML(latex) {
    try {
        const mathDocument = mathjax.document('', { InputJax: tex });
        const node = mathDocument.convert(latex, {
            display: false,
            em: 16,
            ex: 8,
            containerWidth: 80 * 16
        });

        const visitor = new SerializedMmlVisitor();
        const mathml = visitor.visitTree(node);

        return mathml;
    } catch (error) {
        console.error('Error converting LaTeX to MathML:', error);
        return null;
    }
}

/**
 * Convert MathML to OMML (Office Math ML)
 * @param {string} mathml - MathML string
 * @returns {string} OMML string
 */
export function mathMLToOmml(mathml) {
    try {
        return MathML2OMML(mathml);
    } catch (error) {
        console.error('Error converting MathML to OMML:', error);
        return null;
    }
}

/**
 * Convert LaTeX directly to OMML
 * @param {string} latex - LaTeX string
 * @returns {string} OMML string or null if conversion fails
 */
export function latexToOmml(latex) {
    const mathml = latexToMathML(latex);
    if (!mathml) return null;

    return mathMLToOmml(mathml);
}
