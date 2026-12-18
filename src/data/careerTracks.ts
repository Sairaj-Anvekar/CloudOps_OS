export interface CertificationTrack {
  id: string;
  name: string;
  provider: string;
  level: 'Foundational' | 'Associate' | 'Specialty';
  category: 'Cloud' | 'DevOps' | 'Linux';
  description: string;
  requiredTopics: string[];
  minProjects: number;
  examFocus: string[];
}

export interface JobTrack {
  id: string;
  title: string;
  track: 'Cloud' | 'DevOps' | 'Hybrid';
  level: 'Entry' | 'Junior';
  description: string;
  requiredTopics: string[];
  minProjects: number;
  keyResponsibilities: string[];
}

export interface TrackProgress {
  unlocked: boolean;
  coveredTopics: string[];
  missingTopics: string[];
  topicPercent: number;
  projectsMet: boolean;
  overallPercent: number;
}

export const CERTIFICATIONS: CertificationTrack[] = [
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    provider: 'AWS',
    level: 'Foundational',
    category: 'Cloud',
    description: 'Validates core AWS cloud concepts, IAM, compute/storage basics, and billing/cost models.',
    requiredTopics: ['C1', 'C2', 'C4', 'C8'],
    minProjects: 1,
    examFocus: ['Shared responsibility model', 'Core EC2/S3/VPC basics', 'IAM & pricing'],
  },
  {
    id: 'linux-admin',
    name: 'Linux Systems Administration (RHCSA / LFCS)',
    provider: 'Red Hat / Linux Foundation',
    level: 'Associate',
    category: 'Linux',
    description: 'Hands-on proficiency with Linux filesystems, permissions, systemd, networking, and troubleshooting.',
    requiredTopics: ['F1', 'F2', 'F4', 'F8', 'F9', 'F10'],
    minProjects: 2,
    examFocus: ['systemd & processes', 'Storage & permissions', 'Network & firewall debugging'],
  },
  {
    id: 'aws-saa',
    name: 'AWS Certified Solutions Architect – Associate',
    provider: 'AWS',
    level: 'Associate',
    category: 'Cloud',
    description: 'Designing resilient, secure, high-performing, and cost-optimized architectures on AWS.',
    requiredTopics: ['F4', 'F6', 'F9', 'C1', 'C2', 'C3', 'C4', 'C5', 'C7', 'C8'],
    minProjects: 4,
    examFocus: ['Multi-AZ VPC & ALB design', 'Managed DBs & storage tiers', 'IAM & cost optimization'],
  },
  {
    id: 'terraform-assoc',
    name: 'HashiCorp Certified: Terraform Associate',
    provider: 'HashiCorp',
    level: 'Associate',
    category: 'DevOps',
    description: 'Provisioning and managing cloud infrastructure reproducibly using Infrastructure as Code.',
    requiredTopics: ['F7', 'C2', 'C3', 'C4', 'D2'],
    minProjects: 3,
    examFocus: ['State & remote backends', 'Modules & variables', 'Plan/apply lifecycle'],
  },
  {
    id: 'aws-cloudops',
    name: 'AWS Certified CloudOps Engineer – Associate',
    provider: 'AWS',
    level: 'Associate',
    category: 'Cloud',
    description: 'Operating, monitoring, troubleshooting, and securing production workloads on AWS.',
    requiredTopics: ['F2', 'F10', 'C2', 'C3', 'C4', 'C5', 'C6', 'C8', 'D6', 'D8', 'P2'],
    minProjects: 5,
    examFocus: ['CloudWatch & incident triage', 'SSM & AWS CLI operations', 'Backup, DR & patching'],
  },
  {
    id: 'cka',
    name: 'Certified Kubernetes Administrator (CKA)',
    provider: 'CNCF',
    level: 'Associate',
    category: 'DevOps',
    description: 'Deploying, networking, securing, and troubleshooting containerized workloads in Kubernetes.',
    requiredTopics: ['F2', 'F4', 'F9', 'D1', 'D5'],
    minProjects: 5,
    examFocus: ['Workloads, Services & Ingress', 'Storage & ConfigMaps/Secrets', 'Cluster troubleshooting'],
  },
];

export const JOB_ROLES: JobTrack[] = [
  {
    id: 'jr-linux-admin',
    title: 'Junior Linux / Systems Administrator',
    track: 'Hybrid',
    level: 'Entry',
    description: 'Manage Linux servers, user access, services, logs, and routine troubleshooting.',
    requiredTopics: ['F1', 'F2', 'F4', 'F7', 'F9', 'F10'],
    minProjects: 2,
    keyResponsibilities: [
      'Server hardening, permissions, and systemd service management',
      'Diagnosing network, DNS, and disk/resource issues',
      'Automating routine maintenance with Bash',
    ],
  },
  {
    id: 'cloud-support',
    title: 'Cloud Support Engineer',
    track: 'Cloud',
    level: 'Entry',
    description: 'First-line technical troubleshooting across AWS compute, networking, IAM, and Linux workloads.',
    requiredTopics: ['F2', 'F4', 'F5', 'F9', 'F10', 'C1', 'C2', 'C3', 'C4', 'C6', 'P1', 'P2'],
    minProjects: 3,
    keyResponsibilities: [
      'Triaging EC2, VPC, Security Group, and IAM permission issues',
      'Reading application, OS, and CloudWatch logs to isolate root cause',
      'Writing clear incident summaries and runbooks',
    ],
  },
  {
    id: 'cloud-ops',
    title: 'Cloud Operations Engineer',
    track: 'Cloud',
    level: 'Entry',
    description: 'Keep cloud environments reliable, monitored, backed up, and cost-controlled.',
    requiredTopics: ['F2', 'F4', 'F6', 'F8', 'F10', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'D6', 'D8', 'P2'],
    minProjects: 5,
    keyResponsibilities: [
      'Monitoring metrics, alerts, and dashboards (CloudWatch / Prometheus)',
      'Managing backups, restores, and high-availability configurations',
      'Tracking budgets, rightsizing, and patching via Systems Manager',
    ],
  },
  {
    id: 'entry-cloud-eng',
    title: 'Entry-Level Cloud Engineer',
    track: 'Cloud',
    level: 'Entry',
    description: 'Build and deploy AWS infrastructure using VPCs, managed services, containers, and IaC.',
    requiredTopics: ['F2', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'D1', 'D2'],
    minProjects: 5,
    keyResponsibilities: [
      'Provisioning VPCs, ALBs, RDS, and EC2/S3 via Terraform',
      'Containerizing apps with Docker and deploying to AWS',
      'Enforcing least-privilege IAM and secrets hygiene',
    ],
  },
  {
    id: 'jr-devops',
    title: 'Junior DevOps Engineer',
    track: 'DevOps',
    level: 'Junior',
    description: 'Own CI/CD pipelines, Infrastructure as Code, configuration management, and Kubernetes deployments.',
    requiredTopics: ['F2', 'F4', 'F7', 'F8', 'F9', 'C1', 'C2', 'C3', 'C4', 'C5', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
    minProjects: 7,
    keyResponsibilities: [
      'Building automated test/build/deploy pipelines in GitHub Actions',
      'Managing infrastructure with Terraform and Ansible',
      'Operating containerized workloads in Docker & Kubernetes',
    ],
  },
];

export function evaluateTrack(
  requiredTopics: string[],
  minProjects: number,
  coveredTopicIds: string[],
  completedProjectsCount: number
): TrackProgress {
  const coveredSet = new Set(coveredTopicIds.map((id) => id.toUpperCase()));
  const coveredTopics = requiredTopics.filter((id) => coveredSet.has(id.toUpperCase()));
  const missingTopics = requiredTopics.filter((id) => !coveredSet.has(id.toUpperCase()));

  const topicPercent =
    requiredTopics.length > 0
      ? Math.round((coveredTopics.length / requiredTopics.length) * 100)
      : 100;

  const projectsMet = completedProjectsCount >= minProjects;
  const projectRatio = minProjects > 0 ? Math.min(completedProjectsCount / minProjects, 1) : 1;

  // Weight topics 80% and completed projects 20%
  const overallPercent = Math.round(topicPercent * 0.8 + projectRatio * 20);
  const unlocked = missingTopics.length === 0 && projectsMet;

  return {
    unlocked,
    coveredTopics,
    missingTopics,
    topicPercent,
    projectsMet,
    overallPercent,
  };
}
