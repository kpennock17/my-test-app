"use client";

import React, { useState, useCallback, useMemo, FC, ChangeEvent } from 'react';

interface CounterProps {
    initialCount?: number;
    initialStep?: number;
}

const Counter: FC<CounterProps> = ({ initialCount = 0, initialStep = 1 }) => {
    const [count, setCount] = useState<number>(initialCount);
    const [step, setStep] = useState<number>(initialStep);

    const safeStep = useMemo(() => Math.max(1, Math.floor(step)), [step]);

    const increment = useCallback(() => {

        setCount(c => c + safeStep);
    }, [safeStep]);


    const decrement = useCallback(() => {
        if (count - safeStep >= 0) {
            setCount(c => c - safeStep);
        }
    }, [count, safeStep]);

    const reset = useCallback(() => {
        setCount(initialCount);
        setStep(initialStep);
    }, [initialCount, initialStep]);


    const handleStepChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {

        const newStep = Number(event.target.value);
        setStep(newStep);
    }, []);


    const isDecrementDisabled = useMemo(() => {
        return count - safeStep < 0;
    }, [count, safeStep]);

    return (
        <div className="p-6 border border-gray-200 rounded-xl shadow-lg bg-white dark:bg-zinc-900 dark:border-zinc-700 w-full max-w-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-zinc-50">Button Counter</h2>

            <div
                aria-live="polite"
                className="text-6xl font-extrabold my-8 min-h-[1.2em] text-center text-blue-600 dark:text-blue-400 tabular-nums"
            >
                {count}
            </div>

            <div className="flex gap-3 justify-center mb-6">
                <button
                    onClick={increment}
                    className="flex-1 px-4 py-2 text-lg font-semibold rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors disabled:opacity-50"
                    aria-label={`Increment by ${safeStep}`}
                >
                    +{safeStep}
                </button>


                <button
                    onClick={decrement}
                    disabled={isDecrementDisabled}
                    className={`flex-1 px-4 py-2 text-lg font-semibold rounded-lg transition-colors ${
                        isDecrementDisabled
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-zinc-700 dark:text-zinc-500'
                            : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                    aria-label={`Decrement by ${safeStep}`}
                >
                    -{safeStep}
                </button>
            </div>
            
            <div className="flex flex-col items-center justify-center gap-3">
                <div className="flex items-center">
                    <label htmlFor={`step-input-${initialCount}`} className="text-gray-700 dark:text-zinc-300 mr-3 text-sm font-medium">
                        Step Amount:
                    </label>
                    <input
                        id={`step-input-${initialCount}`}
                        type="number"
                        min="1"
                        value={step}
                        onChange={handleStepChange}
                        className="w-20 p-2 text-center border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                        aria-label="Change the increment and decrement step amount"
                    />
                </div>

                <button
                    onClick={reset}
                    className="w-full mt-2 px-4 py-2 text-md font-medium rounded-lg border border-gray-400 text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                >
                    Reset Counter
                </button>
            </div>
        </div>
    );
}

export default Counter;