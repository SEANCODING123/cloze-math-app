import React, { useRef } from 'react';
import { Plus, Trash2, EyeOff, Image as ImageIcon, X } from 'lucide-react';
import MathInput from './MathInput';

export default function ProblemCard({
    problem,
    index,
    onUpdate,
    onRemove,
    onAddStep,
    onRemoveStep,
    onUpdateStep,
    onImageUpload,
    onRemoveImage
}) {
    // We store refs for this problem's steps
    const stepRefs = useRef({});

    const handleHideSelection = (stepId) => {
        const ref = stepRefs.current[stepId];
        if (ref) {
            ref.insertCloze();
            ref.focus();
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onImageUpload(problem.id, reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="group relative bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors print:border-none print:p-0 print:bg-white print:mb-8">
            {/* Header / Controls */}
            <div className="flex justify-between items-start mb-4 print:hidden">
                <span className="text-gray-500 font-medium">Problem {index + 1}</span>
                <div className="flex gap-2">
                    <label className="cursor-pointer flex items-center gap-1 text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded hover:bg-gray-200 transition-colors">
                        <ImageIcon size={14} />
                        Add Image
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                    </label>
                    <button
                        onClick={() => onRemove(problem.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            {/* Print View: Problem Number */}
            <div className="hidden print:block font-bold mb-2 text-lg">
                {index + 1}.
            </div>

            {/* Image Display */}
            {problem.image && (
                <div className="mb-4 relative inline-block">
                    <img src={problem.image} alt="Problem" className="max-h-64 rounded border border-gray-200" />
                    <button
                        onClick={() => onRemoveImage(problem.id)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 print:hidden"
                    >
                        <X size={12} />
                    </button>
                </div>
            )}

            {/* Steps */}
            <div className="space-y-3">
                {problem.steps.map((step, stepIndex) => (
                    <div key={step.id} className="flex gap-2 items-start">
                        {/* Step Label (Optional, maybe for print?) */}
                        {/* <div className="mt-2 text-gray-400 text-xs w-4">{stepIndex + 1}.</div> */}

                        <div className="flex-1">
                            {/* Step Controls */}
                            <div className="flex justify-end mb-1 print:hidden opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleHideSelection(step.id)}
                                    className="mr-2 text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                                >
                                    <EyeOff size={12} /> Hide Selection
                                </button>
                                {problem.steps.length > 1 && (
                                    <button
                                        onClick={() => onRemoveStep(problem.id, step.id)}
                                        className="text-xs text-red-400 hover:text-red-600"
                                    >
                                        Remove Step
                                    </button>
                                )}
                            </div>

                            <MathInput
                                ref={el => stepRefs.current[step.id] = el}
                                value={step.latex}
                                onChange={(val) => onUpdateStep(problem.id, step.id, val)}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Step Button */}
            <div className="mt-3 print:hidden">
                <button
                    onClick={() => onAddStep(problem.id)}
                    className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                >
                    <Plus size={16} /> Add Step
                </button>
            </div>
        </div>
    );
}
