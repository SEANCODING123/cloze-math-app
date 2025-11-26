import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import 'mathlive';

const MathInput = forwardRef(({ value, onChange }, ref) => {
    const mfRef = useRef(null);

    useImperativeHandle(ref, () => ({
        insertCloze: () => {
            if (mfRef.current) {
                // Wrap selection in \class{cloze-box}{...}
                const selection = mfRef.current.selection;
                if (selection && !selection.isCollapsed) {
                    const selectedLatex = mfRef.current.getValue(selection, 'latex');
                    if (selectedLatex) {
                        mfRef.current.executeCommand(['insert', `\\class{cloze-box}{${selectedLatex}}`, {
                            format: 'latex',
                            selectionMode: 'placeholder'
                        }]);
                    }
                }
            }
        },
        focus: () => {
            mfRef.current?.focus();
        }
    }));

    useEffect(() => {
        if (mfRef.current) {
            if (mfRef.current.value !== value) {
                mfRef.current.value = value;
            }
        }
    }, [value]);

    const handleInput = (evt) => {
        onChange(evt.target.value);
    };

    return (
        <math-field
            ref={mfRef}
            onInput={handleInput}
            style={{
                width: '100%',
                padding: '8px',
                fontSize: '1.2rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                display: 'block',
            }}
        >
            {value}
        </math-field>
    );
});

export default MathInput;
