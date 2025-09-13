// 

// ===============================================
// src/app/(routes)/dashboard/availability/page.js
"use client";

import React, { useEffect, useState } from 'react';
import days from '../../_utils/daysList';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { doc, getDoc, updateDoc, getFirestore } from "firebase/firestore";
import { app } from '../confing/FirebaseConfing';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import { toast } from 'sonner';
import Checkbox from '@/components/ui/checkbox';

const Availability = () => {
  const db = getFirestore(app);
  const { user } = useKindeBrowserClient();

  const [daysAvailable, setDaysAvailable] = useState({
    sunday: false,
    monday: false,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
  });

  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [loading, setLoading] = useState(true);

  const onHandle = (day, checked) => {
    setDaysAvailable(prev => ({
      ...prev,
      [day]: checked,
    }));
  };

  const getMeetingData = async () => {
    if (!user?.email) return;

    try {
      const docRef = doc(db, "Meeting", user.email);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.daysAvailable) setDaysAvailable(data.daysAvailable);
        if (data.startTime) setStartTime(data.startTime);
        if (data.endTime) setEndTime(data.endTime);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to enter data");
    }
  };

  const handleClick = async () => {
    if (!user?.email) return toast.error("ٌrequired");
    if (!startTime || !endTime) return toast.error("All Field");

    try {
      await updateDoc(doc(db, "Meeting", user.email), {
        daysAvailable,
        startTime,
        endTime,
      });
      toast.success("Save");
    } catch (error) {
      toast.error("Failure To Save");
    }
  };

  useEffect(() => {
    const load = async () => {
      await getMeetingData();
      setLoading(false);
    };
    load();
  }, [user]);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div className='p-7 max-w-3xl mx-auto'>
      <h2 className='text-3xl font-bold mt-8 text-teal-700'>Available Date And Time</h2>
      <hr className='my-4 text-slate-300' />

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6'>
        {days.map((item) => (
          <div key={item.day} className='flex items-center gap-2'>
            <Checkbox
              checked={!!daysAvailable[item.day]}
              onCheckedChange={(checked) => onHandle(item.day, checked)}
            />
            <label className="capitalize">{item.day}</label>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row gap-10 mt-10'>
        <div className='flex-1'>
          <label className='block font-bold mb-2'>Start Time</label>
          <Input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>
        <div className='flex-1'>
          <label className='block font-bold mb-2'>End Time</label>
          <Input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>
      </div>

      <Button onClick={handleClick} className="mt-8 bg-teal-600 text-white">
        Save
      </Button>
    </div>
  );
};

export default Availability;