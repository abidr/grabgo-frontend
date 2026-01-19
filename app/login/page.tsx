'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import * as z from 'zod';

const login = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      setError('');
      login.parse({ email, password });

      const request = {
        email,
        password,
      };

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/managers/sign-in`,
        request,
        {
          withCredentials: true,
        }
      );

      router.push('/dashboard');
    } catch (error) {
      if (error instanceof z.ZodError) {
        setError(error.issues[0].message);
      } else if (axios.isAxiosError(error)) {
        setError(
          error.response?.data.message || 'Error logging in. Please try again.'
        );
      }
    }
  };
  return (
    <div className="w-96 ml-auto mr-auto mt-20 bg-white p-8 shadow-md rounded-md">
      <div className="text-xl font-bold">GrabGo Login</div>
      <div className="">
        <InputField label="Email" onChange={(e) => setEmail(e.target.value)} />
        <InputField
          label="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="">
        <Button label="Login" onClick={handleLogin} />
      </div>
    </div>
  );
}
