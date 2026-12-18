import { useLocalData } from './useLocalData';
import type { ProfileSettings } from '../types';

const PROFILE_KEY = 'cloudops_os_profile_v1';

const DEFAULT_PROFILE: ProfileSettings = {
  name: 'Anvek',
  headline: 'Aspiring Cloud & DevOps Engineer',
  bio: 'Learning cloud engineering and DevOps through practical infrastructure, Linux, networking and automation labs.',
  location: 'India',
  githubUrl: '',
  linkedinUrl: '',
};

export function useProfile() {
  const [profile, setProfile, saveError] = useLocalData<ProfileSettings>(PROFILE_KEY, DEFAULT_PROFILE);

  const updateProfile = (patch: Partial<ProfileSettings>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const replaceProfile = (next: ProfileSettings) => {
    setProfile(next);
  };

  return { saveError, profile, updateProfile, replaceProfile };
}
