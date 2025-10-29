import React, { useEffect } from 'react';
import { Stack, useRouter } from 'expo-router';
import { useSelector } from 'react-redux';

export default function TabLayout() {
  const { userData } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (userData) {
        router.replace('/home');
      } else {
        router.replace('/');
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [userData]);

  return (
    <Stack>
      <Stack.Screen name="home" options={{ headerShown: false }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
