'use client';
import { useEffect, useState } from 'react';

const Year = () => {
  const [year, setYear] = useState('');
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
};

export default Year;
