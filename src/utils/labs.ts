import type { ImportedProjectJSON } from '../types';
import { SAMPLE_PROJECT } from '../hooks/useProjects';

const local = {
  category: 'Fundamentals',
  environment: 'Ubuntu 24.04 · WSL2',
  ramDiskBudget: 'Under 256 MB extra RAM and 50 MB disk with tools installed',
  readmeAndCleanup: [
    'Document your verification in a README without personal paths or secrets.',
    'Remove only the temporary lab files you created. Close the lab terminal.',
  ],
};

export const labs: ImportedProjectJSON[] = [
  {
    ...local,
    title: 'Linux filesystem basics',
    tags: ['Linux', 'Files and paths'],
    estimatedTime: '1–2 hours',
    scenario:
      'Prepare a tidy workspace for a small operations team. They need to keep incoming reports separate from processed files and find a report from any directory.',
    whatYouWillLearn: [
      'Navigate a Linux filesystem',
      'Manage files without losing originals',
      'Explain absolute and relative paths',
    ],
    requirements: [
      'Use a new practice folder inside your home directory. Work without administrator privileges.',
      'Separate incoming reports, processed reports and backups into three directories.',
      'Create two sample reports. Back up both and move one into the processed directory.',
      'Locate the processed report from outside the workspace using two different paths.',
    ],
    thingsToResearch: [
      { topic: 'Home and working directories', required: true },
      { topic: 'Relative vs absolute paths', required: true },
      { topic: 'Hidden files', required: false },
    ],
    doneWhen: [
      'One incoming report, one processed report and two backups are present.',
      'Both paths point to the same report. Verify its contents.',
    ],
    reflect: [
      'What changes when your current directory changes?',
      'How did you check that the originals were safe?',
    ],
  },
  {
    ...local,
    title: 'Map a DNS lookup',
    tags: ['Networking', 'DNS'],
    estimatedTime: '1 hour',
    scenario:
      'A teammate wants to know what happens between typing example.com and reaching the website. Trace the request from your Ubuntu environment.',
    whatYouWillLearn: ['Separate name resolution from HTTP connectivity'],
    requirements: [
      'Identify the resolver used by your Ubuntu environment.',
      'Record the address records for example.com.',
      'Compare the result with a lookup under the reserved .invalid domain.',
    ],
    thingsToResearch: [
      { topic: 'Resolvers, A and AAAA records', required: true },
      { topic: 'DNS cache lifetime', required: false },
    ],
    doneWhen: [
      'Explain how the successful lookup differs from the failed one.',
      'Check the HTTP response separately from the DNS result.',
    ],
    reflect: [
      'Does a successful DNS response prove that a web server is available?',
      'What would you inspect first if only the name lookup failed?',
    ],
  },
  {
    ...local,
    title: 'Version a runbook with Git',
    tags: ['Git', 'Documentation'],
    estimatedTime: '1–2 hours',
    scenario:
      'Your team needs a reliable change history for a simple operations runbook. Try a change on a branch before combining it with the main version.',
    requirements: [
      'Create a local practice repository with a short runbook.',
      'Record a change on a separate branch.',
      'Integrate the change and inspect the history.',
    ],
    thingsToResearch: [
      { topic: 'Working tree, staging and commits', required: true },
      { topic: 'Branches and merging', required: true },
    ],
    doneWhen: [
      'The latest version contains both changes and the working tree is clean.',
      'Compare the initial version with the latest one.',
    ],
    reflect: [
      'Why separate changes into commits?',
      'What is the difference between a branch and a copy of a folder?',
    ],
  },
  SAMPLE_PROJECT,
];
