'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [message, setMessage] = useState('');

  const handleClick = () => {
    console.log("Hello World");
    setMessage('Hello world');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 space-y-4">
      <p className="text-lg text-gray-700">Click the button to see a message!</p>
      <Button onClick={handleClick}>Hello world</Button>
      {message && <p className="mt-4 text-xl font-bold text-blue-600">{message}</p>}
    </div>
  );
}