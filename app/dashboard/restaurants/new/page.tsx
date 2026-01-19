'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import * as z from 'zod';

const register = z.object({
  name: z.string().min(1),
  address: z.string().min(1),
  phoneNumber: z.string().length(11),
});

export default function New() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    try {
      setError('');
      register.parse({
        name,
        address,
        phoneNumber,
      });
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/restaurants`,
        {
          name,
          address,
          phoneNumber,
        },
        {
          withCredentials: true,
        }
      );
      toast.success('Restaurant registered successfully');
      router.push('/dashboard/restaurants');
    } catch (error) {
      if (error instanceof z.ZodError) {
        setError(error.issues[0].message);
      } else if (axios.isAxiosError(error)) {
        setError(
          error.response?.data.message || 'Error registering. Please try again.'
        );
      }
    }
  };
  return (
    <div className="w-96 ml-auto mr-auto mt-20 bg-white p-8 shadow-md rounded-md">
      <div className="text-xl font-bold">Create Restaurant</div>
      <div className="">
        <InputField label="Name" onChange={(e) => setName(e.target.value)} />
        <InputField
          label="Address"
          onChange={(e) => setAddress(e.target.value)}
        />
        <InputField
          label="Phone Number"
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="">
        <Button label="Create" onClick={handleRegister} />
      </div>
    </div>
  );
}
