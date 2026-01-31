import { useEffect, useState } from 'react';

export const useChangeBodyClassLock = condition => {
  useEffect(() => {
    if (condition) {
      document.body.classList.add('lock');
    } else {
      document.body.classList.remove('lock');
    }
  }, [condition]);
};

export const useThrottle = (value, delay = 200) => {
  const [throttledValue, setThrottledValue] = useState(value);

  useEffect(() => {
    const handlerId = setTimeout(() => {
      setThrottledValue(value);
    }, delay);

    return () => clearTimeout(handlerId);
  }, [value, delay]);

  return throttledValue;
};
