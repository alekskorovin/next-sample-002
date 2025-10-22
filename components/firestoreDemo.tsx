'use client';

import React, { useEffect, useState } from 'react';
import { db } from '../firebaseConfig';
import { collection, addDoc, getDocs } from 'firebase/firestore';

const FirestoreDemo = () => {
  const [data, setData] = useState<{message: string}[]>([]);
  const [newMessage, setNewMessage] = useState('');

  const fetchMessages = async () => {
    const querySnapshot = await getDocs(collection(db, "messages"));
    setData(querySnapshot.docs.map(doc => doc.data() as {message: string}));
  };

  const addMessage = async () => {
    try {
      await addDoc(collection(db, "messages"), { message: newMessage });
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  useEffect(() => {
    console.log('Fetched data:', data);
  }, [data]);

  return (
    <div className='pt-5 w-full'>
      <h2 className='mb-5 font-bold text-4xl'>Firestore Messages</h2>
      <div>
        <input
          className='mr-5 border-2 rounded-2xl p-2'
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Write a message"
        />
        <button className="border-2 rounded-2xl p-2 cursor-pointer" onClick={addMessage}>Add Message</button>
      </div>
      <div className='py-10'>
        <button className="border-2 rounded-2xl p-2 cursor-pointer" onClick={fetchMessages}>Fetch Messages</button>
        <ul>
          {data.map((item, index) => (
            <li className='p-5 border-2 border-amber-100 rounded-2xl my-5' key={`${item.message}-${index}`}>{item.message}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FirestoreDemo;