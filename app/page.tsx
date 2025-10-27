import Counter from './counter';
import { FC } from 'react';

const Home: FC = () => {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-zinc-50 dark:bg-black font-sans">
      <h1 className="text-4xl font-bold my-10 text-gray-800 dark:text-zinc-50">
        Next.js Button Counter
      </h1>
      <p className="mb-8 text-lg text-gray-600 dark:text-gray-400 text-center">
        Two instances of the reusable Counter component.
      </p>

      <div className="w-full flex justify-center">
        <Counter />
      </div>

      <div className="w-full flex justify-center mt-8">
        <Counter initialCount={5} initialStep={2} />
      </div>

      <p className="mt-10 text-sm text-gray-500 dark:text-gray-500">
        Note: The Counter component uses "use client" as it manages state.
      </p>
    </main>
  );
}

export default Home;