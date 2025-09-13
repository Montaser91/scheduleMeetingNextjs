// src/app/_components/Header.js
"use client";

import React from 'react';

import Image from 'next/image';
import { RegisterLink, LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <div>
      <div className='flex justify-between items-center p-4 shadow-md'>
        <Image className='w-[70px] md:w-[100px]' src="/logo.png" width={100} height={70} alt='meetlogo' />
        <ul className='hidden md:flex gap-14 font-black text-teal-500'>
          <li className='hover:bg-teal-100 transition-all duration-300 cursor-pointer p-2'>Product</li>
          <li className='hover:bg-teal-100 transition-all duration-300 cursor-pointer p-2'>Pricing</li>
          <li className='hover:bg-teal-100 transition-all duration-300 cursor-pointer p-2'>About us</li>
          <li className='hover:bg-teal-100 transition-all duration-300 cursor-pointer p-2'>Contact us</li>
        </ul>
        <div>
          <Button className='bg-teal-500 mr-3 cursor-pointer px-3 py-2'>
            <LoginLink>Sign in</LoginLink>
          </Button>
          <Button className='bg-yellow-300 cursor-pointer px-3 py-2'>
            <RegisterLink>Sign up</RegisterLink>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Header;