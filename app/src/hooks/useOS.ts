import { useState, useEffect } from 'react';

export type OS = 'Windows' | 'Mac' | 'Linux' | 'Other';

export const useOS = () => {
  const [os, setOs] = useState<OS>('Other');

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    const platform = window.navigator.platform;
    const macosPlatforms = ['Macintosh', 'MacIntel', 'MacPPC', 'Mac68K'];
    const windowsPlatforms = ['Win32', 'Win64', 'Windows', 'WinCE'];
    const iosPlatforms = ['iPhone', 'iPad', 'iPod'];

    let detectedOS: OS = 'Other';

    if (macosPlatforms.indexOf(platform) !== -1) {
      detectedOS = 'Mac';
    } else if (iosPlatforms.indexOf(platform) !== -1) {
      detectedOS = 'Mac'; // Treating iOS as Mac for simplicity or just Other? Usually Mac desktops.
    } else if (windowsPlatforms.indexOf(platform) !== -1) {
      detectedOS = 'Windows';
    } else if (/Android/.test(userAgent)) {
      detectedOS = 'Linux'; // Android is Linux based, but maybe Other is better?
    } else if (!detectedOS && /Linux/.test(platform)) {
      detectedOS = 'Linux';
    }

    // Fallback for newer browsers where platform is less reliable
    if (detectedOS === 'Other') {
      if (userAgent.indexOf('Win') !== -1) detectedOS = 'Windows';
      if (userAgent.indexOf('Mac') !== -1) detectedOS = 'Mac';
      if (userAgent.indexOf('Linux') !== -1) detectedOS = 'Linux';
    }

    setOs(detectedOS);
  }, []);

  return os;
};
