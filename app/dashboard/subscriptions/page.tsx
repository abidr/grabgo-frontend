'use client';

import Button from '@/components/Button';
import Loading from '@/components/Loading';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type Subscription = {
  id: string;
  type: string;
  duration: number;
  price: number;
};

const Subscriptions = () => {
  const [activeSub, setActiveSub] = useState<Subscription | null>(null);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/subscriptions/all`,
        {
          withCredentials: true,
        }
      );
      const { data: activeSubData } = await axios.get(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/subscriptions/manager`,
        {
          withCredentials: true,
        }
      );
      setActiveSub(activeSubData || null);
      setSubscriptions(data);
    } catch (e) {
      console.error('Error loading subscriptions:', e);
    } finally {
      setLoading(false);
    }
  };

  const subscribe = async (id: string) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_ENDPOINT}/subscriptions/subscribe/${id}`,
        {},
        {
          withCredentials: true,
        }
      );
      toast.success('Subscription successful');
      loadData();
    } catch {
      toast.error('Error subscribing to subscription');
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
      <div className="">
        <h1 className="text-2xl font-bold mb-4">Subscriptions</h1>
        {activeSub ? (
          <p className="mb-4">
            Your active subscription: {activeSub.type} - {activeSub.duration}{' '}
            Months
          </p>
        ) : (
          <p className="mb-4">You have no active subscription.</p>
        )}
      </div>
      <table className="w-full table-auto border-collapse border border-slate-300">
        <thead>
          <tr>
            <th className="border border-slate-300 px-4 py-2 text-left">ID</th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Type
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Duration
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Price
            </th>
            <th className="border border-slate-300 px-4 py-2 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map((subscription: Subscription) => (
            <tr key={subscription.id}>
              <td className="border border-slate-300 px-4 py-2">
                {subscription.id}
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {subscription.type}
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {subscription.duration} Months
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {subscription.price} BDT
              </td>
              <td className="border border-slate-300 px-4 py-2 gap-4 flex items-center">
                {activeSub?.id === subscription.id ? (
                  <span className="text-green-600 font-bold">Active</span>
                ) : (
                  <Button
                    label="Subscribe"
                    onClick={() => subscribe(subscription.id)}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Subscriptions;
