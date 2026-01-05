'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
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
  useEffect(() => {
    loadManagerProfile();
  }, []);
  return <h1>Dashboard Page. Hello {profile?.fullName}</h1>;
}
