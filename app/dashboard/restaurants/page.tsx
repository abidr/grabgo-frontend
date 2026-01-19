'use client';

import Button from '@/components/Button';
import Loading from '@/components/Loading';
import axios from 'axios';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type Restaurant = {
  id: string;
  name: string;
  address: string;
  phoneNumber: string;
};

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/restaurants`,
        {
          withCredentials: true,
        }
      );
      setRestaurants(data);
    } catch (e) {
      console.error('Error loading restaurants:', e);
    } finally {
      setLoading(false);
    }
  };

  const deleteRestaurant = async (id: string) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/restaurants/${id}`,
        {
          withCredentials: true,
        }
      );
      toast.success('Restaurant deleted successfully');
      loadData();
    } catch {
      toast.error('Error deleting restaurant');
    }
  };

  useEffect(() => {
    loadData();
  }, []);
  if (loading) {
    return <Loading />;
  }
  return (
    <div className="p-8 w-[800px] mt-20 ml-auto mr-auto bg-white shadow-md rounded-md">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold mb-4">Restaurants</h1>
        <Link
          href="/dashboard/restaurants/new"
          className="text-yellow-500 mb-4 inline-block border border-yellow-500 px-4 py-2 rounded-md hover:bg-yellow-100"
        >
          + Add New Restaurant
        </Link>
      </div>
      <table className="w-full table-auto border-collapse border border-slate-300">
        <thead>
          <tr>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Restaurant ID
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Name
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Address
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Phone Number
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {restaurants.map((restaurant: Restaurant) => (
            <tr key={restaurant.id}>
              <td className="border border-slate-300 px-4 py-2">
                {restaurant.id}
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {restaurant.name}
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {restaurant.address}
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {restaurant.phoneNumber}
              </td>
              <td className="border border-slate-300 px-4 py-2 gap-4 flex items-center">
                <Link
                  href={`/dashboard/restaurants/${restaurant.id}`}
                  className="text-blue-500 mr-4"
                >
                  Edit
                </Link>
                <Button
                  label="Delete"
                  onClick={() => deleteRestaurant(restaurant.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Restaurants;
