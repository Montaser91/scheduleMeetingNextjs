"use client"
import React, { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import UpcomingMeeting from './_components/UpcomingMeeting'
import { collection, query, where, getDocs, getFirestore } from "firebase/firestore";
import { app } from '../confing/FirebaseConfing';
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs';
import { format } from 'date-fns';
const ScheduledMeeting=()=> {
  const db = getFirestore(app);
  const {user} = useKindeBrowserClient()

  const [meetingList,setMeetingList] = useState([])

    useEffect(()=>{
      user&&upcomingMeeting()
    },[user])

    const upcomingMeeting=async()=>{
        const q = query(collection(db, "ScheduledMeeting"), where("meetingEmail", "==", user?.email));

        const querySnapshot = await getDocs(q);
//         querySnapshot.forEach((doc) => {
//           // doc.data() is never undefined for query doc snapshots
//           console.log( doc.data());
//           // setMeetingList(prev=>[...prev,doc.data()])
          
// });

      const meetings = [];
        querySnapshot.forEach((doc) => {
          meetings.push(doc.data());
        });

        setMeetingList(meetings);


    }


    const filterMeeting=(type)=>{
        if(type=="Upcoming"){
      return  meetingList.filter(item=>item?.formatedTime>=format(new Date(),"t"))
        }
        else{
                return  meetingList.filter(item=>item?.formatedTime<=format(new Date(),"t"))

        }
    }
  
  return (
    <div className='p-10'>
        <h1 className='text-[24px] font-bold p-3'>Scheduled Meeting List</h1>
        <hr className='text-slate-400 p-2'/>

        <Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="Upcoming">Upcoming</TabsTrigger>
    <TabsTrigger value="Past">Past</TabsTrigger>
  </TabsList>
  <TabsContent value="Upcoming">
    <UpcomingMeeting meetingList={filterMeeting("Upcoming")}/>
    </TabsContent>
  <TabsContent value="Past">
 <UpcomingMeeting meetingList={filterMeeting("Past")}/>

  </TabsContent>
</Tabs>

    </div>
  )
}

export default ScheduledMeeting