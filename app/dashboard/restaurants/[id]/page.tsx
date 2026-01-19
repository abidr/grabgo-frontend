'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import Loading from '@/components/Loading';
import axios from 'axios';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import * as z from 'zod';

const register = z.object({
  name: z.string().min(1),
  address: z.string().min(1),
  phoneNumber: z.string().length(11),
});

export default function Edit() {
  const { id } = useParams();
  console.log('Editing restaurant with ID:', id);
  const router = useRouter();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/restaurants/${id}`,
        {
          withCredentials: true,
        }
      );
      setName(data.name);
      setAddress(data.address);
      setPhoneNumber(data.phoneNumber);
    } catch (e) {
      console.error('Error loading restaurants:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setError('');
      register.parse({
        name,
        address,
        phoneNumber,
      });
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/restaurants/${id}`,
        {
          name,
          address,
          phoneNumber,
        },
        {
          withCredentials: true,
        }
      );
      toast.success('Restaurant updated successfully');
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
  if (loading) {
    return <Loading />;
  }
  return (
    <div className="w-96 ml-auto mr-auto mt-20 bg-white p-8 shadow-md rounded-md">
      <div className="text-xl font-bold">Edit Restaurant</div>
      <div className="">
        <InputField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <InputField
          label="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <InputField
          label="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="">
        <Button label="Update" onClick={handleRegister} />
      </div>
    </div>
  );
}
