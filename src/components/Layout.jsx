import React from 'react';
import AdPlaceholder from './AdPlaceholder';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                    {children}
                </div>
            </main>

            {/* Sidebar / Ad Space */}
            <aside className="w-full md:w-80 bg-white border-l border-gray-200 p-4 flex flex-col gap-4 print:hidden">
                <div className="font-semibold text-gray-500 text-sm uppercase tracking-wider mb-2">
                    Sponsored
                </div>
                <AdPlaceholder />
                <AdPlaceholder />
            </aside>
        </div>
    );
}
