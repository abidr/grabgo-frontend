/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const Header = () => {
  const [profile, setProfile] = useState<any>(null);
  const router = useRouter();

  const loadManagerProfile = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/managers/profile`,
        {
          withCredentials: true,
        }
      );
      setProfile(response.data);
    } catch (error) {
      console.error('Error loading manager profile:', error);
    }
  };

  const logout = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/managers/sign-out`,
        {},
        {
          withCredentials: true,
        }
      );
      setProfile(null);
      router.push('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  useEffect(() => {
    loadManagerProfile();
  }, []);

  return (
    <header className="w-full bg-slate-900 flex items-center justify-between px-8 py-4 text-white">
      <div className="">
        <Link href="/">
          <h2 className="text-xl font-bold">GrabGo</h2>
        </Link>
      </div>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        {profile ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <a href="#" onClick={logout}>
              Logout
            </a>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
