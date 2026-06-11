import { cn } from './utils/cn';
import Test from './assets/menu-Icon.svg?react';

function App() {
  const name = 'a';
  return (
    <>
      <p
        className={cn(
          'text-red-500 font-bold text-2xl',
          name === 'a' && 'text-blue-500',
        )}
      >
        <Test />
      </p>
    </>
  );
}

export default App;
