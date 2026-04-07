import { useEffect, useState } from 'react';

export const useChangeBodyClassLock = (condition: boolean): void => {
  useEffect(() => {
    if (condition) {
      document.body.classList.add('lock');
    } else {
      document.body.classList.remove('lock');
    }
  }, [condition]);
};

export const useThrottle = (value: string, delay: number = 200): string => {
  const [throttledValue, setThrottledValue] = useState(value);

  useEffect(() => {
    const handlerId = setTimeout(() => {
      setThrottledValue(value);
    }, delay);

    return () => clearTimeout(handlerId);
  }, [value, delay]);

  return throttledValue;
};
