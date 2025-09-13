"use client";

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const Hero = () => {
  const { user } = useKindeBrowserClient();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  return (
    <div className="text-center mt-20 max-w-3xl m-auto">
      <h1 className='text-[40px] md:text-[60px] text-[#039C96]'>Make scheduling effortless</h1>
      <h2 className='text-[30px] text-slate-400'>our smart scheduling tool helps you find the perfect time in seconds</h2>
      
      <div className='mt-5 p-5'>
        <Button className="bg-[#039C96] mr-3">Sign Up With Google</Button>
        <Button className="bg-[#FEBF2F]">Sign Up With Facebook</Button>
      </div>
      
      <hr className='text-slate-300 my-4' />
      <p><Link href="/create-meeting" className="text-teal-600 font-bold">Sign Up With Email</Link></p>
    </div>
  );
};

export default Hero;