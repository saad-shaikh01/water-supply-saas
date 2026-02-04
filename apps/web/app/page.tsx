import React from 'react';
import { loginSchema } from '@repo/contracts';

export default function Home() {
  console.log('Contract loaded server-side:', loginSchema);
  return (
    <main>
      <h1>Water Supply SaaS</h1>
      <p>Web Client Initialized</p>
    </main>
  );
}
