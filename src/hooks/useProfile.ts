import { useState, useEffect } from 'react';
import type { ProfileSettings } from '../types';

const PROFILE_KEY = 'cloudops_os_profile_v1';

const DEFAULT_PROFILE: ProfileSettings = {
  name: 'Your Name',
  headline: 'Aspiring Cloud & DevOps Engineer',
  bio: 'Building hands-on Cloud Engineering (60%) and DevOps (40%) projects through real-world infrastructure, Linux, networking, and automation labs.',
  location: 'India',
  githubUrl: 'https://github.com/yourusername',
  linkedinUrl: 'https://linkedin.com/in/yourusername',
};

export function useProfile() {
  const [profile, setProfile] = useState<ProfileSettings>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      if (saved) return JSON.parse(saved) as ProfileSettings;
    } catch (err) {
      console.error('Failed to load profile:', err);
    }
    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (err) {
      console.error('Failed to save profile:', err);
    }
  }, [profile]);

  const updateProfile = (patch: Partial<ProfileSettings>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const replaceProfile = (next: ProfileSettings) => {
    setProfile(next);
  };

  return { profile, updateProfile, replaceProfile };
}
