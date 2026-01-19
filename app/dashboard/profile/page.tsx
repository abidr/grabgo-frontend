/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import Loading from '@/components/Loading';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import * as z from 'zod';

const register = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
  phoneNumber: z.string().length(11),
  gender: z.enum(['male', 'female']),
  dateOfBirth: z.string().min(1),
});

export default function Profile() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadManagerProfile = async () => {
    try {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/managers/profile`,
        {
          withCredentials: true,
        }
      );
      setFirstName(data.firstName);
      setLastName(data.lastName);
      setEmail(data.email);
      setPhoneNumber(data.phoneNumber);
      setGender(data.gender);
      setDateOfBirth(data.dateOfBirth);
      setLoading(false);
    } catch {
      router.push('/login');
    }
  };

  useEffect(() => {
    loadManagerProfile();
  }, []);

  const handleRegister = async () => {
    try {
      setError('');
      register.parse({
        firstName,
        lastName,
        email,
        password,
        phoneNumber,
        gender,
        dateOfBirth,
      });
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/managers/profile`,
        {
          firstName,
          lastName,
          email,
          password,
          phoneNumber,
          gender,
          dateOfBirth,
        },
        {
          withCredentials: true,
        }
      );
      toast.success('Profile updated successfully');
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
    <div className="w-[600px] ml-auto mr-auto mt-20 bg-white p-8 shadow-md rounded-md">
      <div className="text-xl font-bold">Profile Settings</div>
      <div className="">
        <InputField
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <InputField
          label="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <InputField
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Gender
          </label>
          <input
            type="radio"
            name="gender"
            checked={gender === 'male'}
            value="male"
            onChange={(e) => setGender(e.target.value)}
          />
          Male
          <input
            type="radio"
            name="gender"
            checked={gender === 'female'}
            value="female"
            onChange={(e) => setGender(e.target.value)}
          />
          Female
        </div>
        <InputField
          label="Date of Birth"
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
        />
        <InputField
          label="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="">
        <Button label="Update" onClick={handleRegister} />
      </div>
    </div>
  );
}
