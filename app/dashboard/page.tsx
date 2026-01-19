/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import Loading from '@/components/Loading';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadManagerProfile = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/managers/profile`,
        {
          withCredentials: true,
        }
      );
      setProfile(response.data);
      setLoading(false);
    } catch {
      router.push('/login');
    }
  };

  useEffect(() => {
    loadManagerProfile();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="p-8 w-[800px] mt-20 ml-auto mr-auto bg-white shadow-md rounded-md">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Welcome, {profile.firstName + ' ' + profile.lastName}!</p>
      <div className="flex flex-row w-full gap-4">
        <Link
          href="/dashboard/subscriptions"
          className="w-full p-4 border border-yellow-500 rounded-md mt-4 hover:bg-yellow-100"
        >
          <h3 className="font-bold text-lg">View Subscriptions</h3>
          <p className="text-slate-500">Check and manage your subscriptions</p>
        </Link>
        <Link
          href="/dashboard/restaurants"
          className="w-full p-4 border border-yellow-500 rounded-md mt-4 hover:bg-yellow-100"
        >
          <h3 className="font-bold text-lg">Manage Restaurants</h3>
          <p className="text-slate-500">Update and track your restaurants</p>
        </Link>
        <Link
          href="/dashboard/profile"
          className="w-full p-4 border border-yellow-500 rounded-md mt-4 hover:bg-yellow-100"
        >
          <h3 className="font-bold text-lg">Profile Settings</h3>
          <p className="text-slate-500">
            View and edit your profile information
          </p>
        </Link>
      </div>
    </div>
  );
}
