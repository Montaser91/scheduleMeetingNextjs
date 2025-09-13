// src/app/user/[userId]/page.js
"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const UserPage=()=> {
  const searchParams = useSearchParams();
  const userId = searchParams.get('id');
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (userId) {
      // fetch user from API
    }
  }, [userId]);

  return <div>عرض مستخدم: {userId}</div>;
}
export default UserPage