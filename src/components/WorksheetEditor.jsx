import React, { useState } from 'react';
import { Plus, Printer } from 'lucide-react';
import ProblemCard from './ProblemCard';

export default function WorksheetEditor() {
    const [problems, setProblems] = useState([
        {
            id: 1,
            image: null,
            steps: [{ id: 101, latex: '2x + 4 = 10' }]
        },
    ]);

    const addProblem = () => {
        setProblems([
            ...problems,
            {
                id: Date.now(),
                image: null,
                steps: [{ id: Date.now() + 1, latex: '' }]
            }
        ]);
    };

    const removeProblem = (id) => {
        setProblems(problems.filter(p => p.id !== id));
    };

    const addStep = (problemId) => {
        setProblems(problems.map(p => {
            if (p.id === problemId) {
                return {
                    ...p,
                    steps: [...p.steps, { id: Date.now(), latex: '' }]
                };
            }
            return p;
        }));
    };

    const removeStep = (problemId, stepId) => {
        setProblems(problems.map(p => {
            if (p.id === problemId) {
                return {
                    ...p,
                    steps: p.steps.filter(s => s.id !== stepId)
                };
            }
            return p;
        }));
    };

    const updateStep = (problemId, stepId, newLatex) => {
        setProblems(problems.map(p => {
            if (p.id === problemId) {
                return {
                    ...p,
                    steps: p.steps.map(s => s.id === stepId ? { ...s, latex: newLatex } : s)
                };
            }
            return p;
        }));
    };

    const handleImageUpload = (problemId, imageDataUrl) => {
        setProblems(problems.map(p => p.id === problemId ? { ...p, image: imageDataUrl } : p));
    };

    const removeImage = (problemId) => {
        setProblems(problems.map(p => p.id === problemId ? { ...p, image: null } : p));
    };

    const handlePrint = () => {
        window.print();
    };

    const handleExport = () => {
        import('../utils/exportUtils').then(module => {
            module.exportToWord(problems);
        });
    };

    return (
        <div className="bg-white shadow-sm rounded-xl p-6 min-h-[500px]">
            <div className="flex justify-between items-center mb-6 print:hidden">
                <h1 className="text-2xl font-bold text-gray-800">Worksheet Editor</h1>
                <div className="flex gap-2">
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Export Word
                    </button>
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        <Printer size={20} />
                        Print
                    </button>
                    <button
                        onClick={addProblem}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Plus size={20} />
                        Add Problem
                    </button>
                </div>
            </div>

            <div className="space-y-6">
                {problems.map((problem, index) => (
                    <ProblemCard
                        key={problem.id}
                        index={index}
                        problem={problem}
                        onRemove={removeProblem}
                        onAddStep={addStep}
                        onRemoveStep={removeStep}
                        onUpdateStep={updateStep}
                        onImageUpload={handleImageUpload}
                        onRemoveImage={removeImage}
                    />
                ))}
            </div>
        </div>
    );
}

