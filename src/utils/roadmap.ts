// Each folder contains the concepts to study, independent of project progress.
interface Section {
  title: string;
  groups: Record<string, Record<string, string[]>>;
}

export const sections: Section[] = [
  {
    title: 'Fundamentals',
    groups: {
      'Computer & operating system basics': {
        'CPU and memory': [
          'CPU cores and clock speed',
          'Scheduling and context switches',
          'RAM, caches and virtual memory',
          'Swap and memory pressure',
        ],
        'Storage and filesystems': [
          'Volatile vs persistent storage',
          'Block devices and partitions',
          'Files, directories and metadata',
          'Read and write latency',
        ],
        'Boot process': [
          'Firmware and boot devices',
          'Bootloader and kernel loading',
          'Initial RAM filesystem',
          'First process and service startup',
        ],
        'Processes and threads': [
          'Programs vs running processes',
          'Process IDs and parent processes',
          'Shared and private memory',
          'Concurrency vs parallelism',
        ],
        'Kernel space vs user space': [
          'Privilege boundaries',
          'System calls',
          'Device drivers',
          'How applications request OS resources',
        ],
      },
      'Linux': {
        'Filesystem hierarchy': [
          '/ — root of the directory tree',
          '/home and /root — personal directories',
          '/etc — system configuration',
          '/bin, /sbin and /usr — programs and libraries',
          '/var and /var/log — changing data and logs',
          '/tmp and /run — temporary files and runtime state',
          '/dev, /proc and /sys — devices, processes and kernel information',
          '/mnt and /media — mounted storage',
          '/opt and /srv — optional software and service data',
        ],
        'Files, directories and paths': [
          'Absolute and relative paths',
          'Working directory, home, . and ..',
          'Hidden files and file types',
          'Creating, moving, copying and removing files',
          'Wildcards and names containing spaces',
          'Finding files by name and metadata',
        ],
        'Links': [
          'Inodes and directory entries',
          'Hard links vs symbolic links',
          'Link counts and file deletion',
          'Broken links and filesystem boundaries',
        ],
        'Permissions and ownership': [
          'Owner, group and others',
          'Read, write and execute bits',
          'Directory traversal vs listing',
          'Symbolic and octal modes',
          'Ownership changes and default permissions with umask',
          'Sticky bit, setuid and setgid',
          'Diagnosing permission denied errors',
        ],
        'Users, groups and sudo': [
          'User IDs and group IDs',
          'Primary and supplementary groups',
          'Login shells and service accounts',
          'Account and group files',
          'Root privileges and sudo policies',
        ],
        'Processes and signals': [
          'Process tree and lifecycle',
          'Running, sleeping, stopped and zombie states',
          'Foreground and background jobs',
          'SIGTERM, SIGKILL and SIGHUP',
          'Graceful shutdown vs forced termination',
        ],
        'systemd services': [
          'Units and service files',
          'Service states and exit codes',
          'Starting vs enabling on boot',
          'Dependencies and ordering',
          'Restart policies',
          'Service users, environment and working directory',
          'Diagnosing failed startup',
        ],
        'Package management': [
          'Package repositories and signing',
          'Package indexes and versions',
          'apt vs dpkg',
          'Dependencies and upgrades',
          'Configuration files and removal',
        ],
        'Logs and journalctl': [
          'System journal vs log files',
          'Filtering by unit, priority and time',
          'Current and previous boots',
          'Persistent vs volatile logs',
          'Log rotation and disk use',
        ],
        'Scheduled jobs and cron': [
          'Cron fields and schedules',
          'User vs system crontabs',
          'Working directory and PATH in jobs',
          'Output, errors and missed runs',
          'systemd timers',
        ],
        'Environment variables': [
          'Shell variables vs exported variables',
          'Parent and child environments',
          'PATH and executable lookup',
          'Login and interactive shell startup files',
          'Quoting and variable expansion',
        ],
        'Pipes and redirection': [
          'Standard input, output and error',
          'Overwrite vs append',
          'Connecting processes with pipes',
          'File descriptors and error routing',
          'Pipeline exit status',
        ],
        'Text processing': [
          'Line and field selection',
          'Patterns and regular expressions',
          'Sorting, grouping and counting',
          'Stream editing and substitution',
          'Parsing structured logs',
        ],
        'Disks, partitions and mounts': [
          'Device names and partitions',
          'Filesystem types and formatting',
          'Mount points and UUIDs',
          'Persistent mounts with /etc/fstab',
          'Free space vs inode usage',
          'Disk usage by directory',
        ],
        'Resource monitoring': [
          'CPU usage vs load average',
          'Available memory, cache and swap',
          'Disk throughput and I/O wait',
          'Per-process resource use',
          'Network traffic and bottlenecks',
        ],
      },
      'Virtualization': {
        'Virtual machines': [
          'Virtual CPUs, RAM and disks',
          'Virtual network adapters',
          'Guest operating systems',
          'Snapshots and clones',
        ],
        'Hypervisors': [
          'Type 1 vs Type 2 hypervisors',
          'Hardware virtualization',
          'Host and guest isolation',
          'Resource contention',
        ],
        'Virtualization and cloud servers': [
          'Instances and host hardware',
          'Machine images and instance sizes',
          'Ephemeral vs persistent disks',
          'Virtual networks and shared infrastructure',
        ],
      },
      'Networking': {
        'OSI and TCP/IP models': [
          'Layer responsibilities',
          'Encapsulation and decapsulation',
          'Frames, packets and segments',
          'Mapping a request to layers',
        ],
        'IP addressing': [
          'IPv4 and IPv6 notation',
          'Public, private and loopback addresses',
          'Interfaces and default gateways',
          'Address resolution with ARP',
        ],
        'Subnetting and CIDR': [
          'Prefix lengths and subnet masks',
          'Network and host portions',
          'Address ranges and broadcast',
          'Overlapping networks',
        ],
        'TCP and UDP': [
          'TCP handshake and connection states',
          'Ordering, retransmission and flow control',
          'UDP datagrams',
          'Transport choices for different workloads',
        ],
        'Ports and sockets': [
          'Source and destination ports',
          'Listening vs established sockets',
          'Ephemeral ports',
          'Loopback vs binding on all interfaces',
        ],
        'DNS': [
          'Resolvers and authoritative servers',
          'Recursive and iterative queries',
          'A, AAAA, CNAME, MX and TXT records',
          'TTL and caching',
          'NXDOMAIN vs timeouts',
        ],
        'DHCP': [
          'Discovery, offer, request and acknowledgment',
          'Leases and renewal',
          'Gateway and DNS options',
        ],
        'HTTP and HTTPS': [
          'Methods and status codes',
          'Headers and message bodies',
          'Cookies and caching',
          'Redirects',
          'Transport encryption with HTTPS',
        ],
        'TLS and certificates': [
          'TLS handshake',
          'Certificate chains and trust stores',
          'Hostnames and expiry',
          'Private keys and certificate renewal',
        ],
        'Routing': [
          'Connected and default routes',
          'Next hops and routing tables',
          'Longest prefix match',
          'Return paths',
        ],
        'NAT': [
          'Source vs destination translation',
          'Port translation',
          'Outbound connections and return traffic',
        ],
        'Firewalls': [
          'Inbound and outbound policies',
          'Stateful vs stateless filtering',
          'Rule order and default policies',
          'Dropped vs rejected traffic',
        ],
        'SSH': [
          'Client, server and host keys',
          'Public key authentication',
          'Authorized keys and file permissions',
          'Remote sessions and connection failures',
        ],
        'Proxies and reverse proxies': [
          'Forward vs reverse proxies',
          'Upstreams and request forwarding',
          'TLS termination',
          'Forwarded headers',
        ],
        'Load balancing': [
          'Layer 4 vs Layer 7',
          'Target selection algorithms',
          'Health checks',
          'Session affinity and failover',
        ],
        'Network troubleshooting': [
          'Link and address checks',
          'DNS vs transport failures',
          'Reachability, routes and packet loss',
          'Timeout vs connection refused',
          'TLS vs application errors',
        ],
      },
      'How applications run': {
        'Processes and listening ports': [
          'Process startup and binding',
          'Address and port conflicts',
          'Background workers',
          'Shutdown and connection draining',
        ],
        'Configuration and environment variables': [
          'Default values and overrides',
          'Configuration files vs runtime settings',
          'Missing or malformed settings',
        ],
        'Dependencies': [
          'Runtime versions',
          'Libraries and package manifests',
          'Lockfiles and reproducible installs',
          'External service dependencies',
        ],
        'Building vs running': [
          'Source code and build tools',
          'Compiled vs interpreted programs',
          'Artifacts and runtime requirements',
          'Startup entry points',
        ],
        'Web servers': [
          'Static files and document roots',
          'Virtual hosts',
          'Request routing',
          'Access and error logs',
        ],
        'APIs and REST': [
          'Endpoints and resources',
          'Methods and idempotency',
          'JSON payloads',
          'Authentication and response codes',
          'Timeouts and retries',
        ],
        'Application logs': [
          'Log levels and timestamps',
          'Structured messages',
          'Request and correlation IDs',
          'Stack traces and error context',
        ],
      },
      'Databases': {
        'SQL basics': [
          'Tables, rows and keys',
          'Filtering and sorting',
          'Joins and aggregation',
          'Transactions and indexes',
        ],
        'Relational vs NoSQL': [
          'Schemas and relationships',
          'Document and key-value models',
          'Consistency and access patterns',
        ],
        'Connections and users': [
          'Connection strings and endpoints',
          'Users and grants',
          'Pooling and connection limits',
        ],
        'Backups and restores': [
          'Logical dumps vs snapshots',
          'Backup consistency and retention',
          'Restore verification',
        ],
        'Replication basics': [
          'Primary and replica roles',
          'Synchronous vs asynchronous replication',
          'Replication lag',
        ],
      },
      'Git & GitHub': {
        'Repositories and staging': [
          'Working tree and index',
          'Tracked vs untracked files',
          'Staged vs unstaged changes',
        ],
        'Commits and history': [
          'Snapshots and commit IDs',
          'Meaningful commit messages',
          'Reading diffs and history',
          'Reverting a change',
        ],
        'Branches': [
          'HEAD and branch references',
          'Creating and switching branches',
          'Feature branches',
        ],
        'Merging': [
          'Common ancestors',
          'Fast-forward vs merge commits',
          'History after a merge',
        ],
        'Conflict resolution': [
          'Conflict markers',
          'Comparing versions',
          'Resolving and verifying a merge',
        ],
        'Remotes, push and pull': [
          'Remote URLs and authentication',
          'Fetch vs pull',
          'Upstream tracking and push',
          'Diverging histories',
        ],
        'Pull requests': [
          'Base and compare branches',
          'Review comments',
          'Automated checks and merging',
        ],
        'Branching workflows': [
          'Short-lived branches',
          'Trunk-based development',
          'Release and hotfix branches',
        ],
        'README files and .gitignore': [
          'Problem, approach and verification evidence',
          'Markdown structure and links',
          'Ignore patterns and already tracked files',
          'Excluding secrets and generated artifacts',
        ],
      },
      'Scripting & automation': {
        'Bash scripting': [
          'Arguments and quoting',
          'Conditionals and loops',
          'Functions and exit codes',
          'Input and output handling',
        ],
        'Python basics': [
          'Types and collections',
          'Control flow',
          'Functions and modules',
          'Virtual environments',
        ],
        'Python file operations': [
          'Paths and directories',
          'Reading and writing text',
          'Context managers',
          'Parsing CSV and JSON',
        ],
        'Calling APIs with Python': [
          'Request methods and headers',
          'Status codes and timeouts',
          'Pagination and response parsing',
        ],
        'Error handling': [
          'Exceptions and exit codes',
          'Retryable vs permanent failures',
          'Logging and cleanup',
        ],
        'YAML': [
          'Indentation and nesting',
          'Mappings and sequences',
          'Quoting and scalar types',
        ],
        'JSON': [
          'Objects and arrays',
          'Primitive types and null',
          'Parsing and validation',
        ],
        'Regular expressions': [
          'Character classes',
          'Anchors and quantifiers',
          'Groups and escaped characters',
        ],
      },
      'Security basics': {
        'Authentication vs authorization': [
          'Identity verification',
          'Roles and permissions',
          'Session lifetime and access checks',
        ],
        'Least privilege': [
          'Scope of actions and resources',
          'Service identities',
          'Removing unnecessary permissions',
        ],
        'SSH keys': [
          'Public and private key pairs',
          'Passphrases and agents',
          'Host key verification',
          'Rotation and revocation',
        ],
        'Secrets handling': [
          'Secret storage boundaries',
          'Redacting logs',
          'Rotation and response to exposure',
        ],
        'Encryption in transit and at rest': [
          'Encrypted connections',
          'Disk and object encryption',
          'Key custody and access',
        ],
        'System hardening': [
          'Removing unused services',
          'Reducing privileges',
          'Secure defaults and audit logs',
        ],
        'Patching': [
          'Package updates and advisories',
          'Testing and maintenance windows',
          'Rollback and verification',
        ],
      },
      'Troubleshooting': {
        'Observing symptoms': [
          'Expected vs actual behavior',
          'Impact and scope',
          'Timeline and recent changes',
        ],
        'Gathering evidence': [
          'Relevant logs and metrics',
          'Configuration differences',
          'Reproducible examples',
        ],
        'Forming a hypothesis': [
          'Dependencies and failure boundaries',
          'Likely causes',
          'Predictions that can be tested',
        ],
        'Testing a hypothesis': [
          'One variable at a time',
          'Control comparisons',
          'Evidence that contradicts a theory',
        ],
        'Applying a fix': [
          'Small reversible changes',
          'Rollback criteria',
          'Recording the change',
        ],
        'Verifying recovery': [
          'Repeat the original request',
          'Check related services',
          'Monitor for recurrence',
        ],
        'Preventing recurrence': [
          'Root causes and contributing factors',
          'Regression tests and alerts',
          'Runbook improvements',
        ],
      },
    },
  },
  {
    title: 'Cloud engineering · AWS',
    groups: {
      'Cloud concepts': {
        'IaaS, PaaS and SaaS': [
          'Service boundaries',
          'Customer vs provider control',
          'Managed vs self-managed workloads',
        ],
        'Regions and Availability Zones': [
          'Regional services',
          'Availability Zone isolation',
          'Latency and data residency',
        ],
        'Shared responsibility model': [
          'Physical security and infrastructure',
          'Guest OS and application responsibilities',
          'Permissions and data protection',
        ],
        'Pricing models': [
          'On-demand usage',
          'Commitment discounts',
          'Interruptible capacity',
          'Data transfer and storage costs',
        ],
      },
      'Billing & cost awareness': {
        'Billing and cost reports': [
          'Cost Explorer and billing periods',
          'Usage by service and region',
          'Cost allocation tags',
        ],
        'Free tier limits': [
          'Eligibility and expiration',
          'Usage allowances and exclusions',
          'Credit balances',
        ],
        'Budgets and alerts': [
          'Actual vs forecast spend',
          'Thresholds and notifications',
          'Alerts vs spending controls',
        ],
        'Unexpected charges': [
          'Idle resources',
          'Storage left after termination',
          'Network transfer and public address charges',
        ],
        'Resource cleanup': [
          'Resource inventory by region',
          'Deletion dependencies',
          'Retained snapshots and backups',
          'Post-cleanup billing review',
        ],
      },
      'Identity & access management (IAM)': {
        'Users and groups': [
          'Account root vs IAM users',
          'Group membership',
          'Human vs workload identities',
        ],
        'Roles': [
          'Trust policies',
          'Assuming a role',
          'Temporary credentials',
          'EC2 instance profiles',
        ],
        'Policies': [
          'Actions and resources',
          'Conditions and wildcards',
          'Identity vs resource policies',
          'Explicit deny and implicit deny',
        ],
        'Least privilege': [
          'Scoping permissions',
          'Separating admin and runtime roles',
          'Reviewing unused permissions',
        ],
        'Multi-factor authentication (MFA)': [
          'Authentication factors',
          'Account recovery',
          'Protecting privileged identities',
        ],
        'Access key risks': [
          'Long-lived vs temporary credentials',
          'Credential exposure paths',
          'Deactivation and rotation',
        ],
      },
      'Compute & storage': {
        'EC2 instance types': [
          'Instance families',
          'vCPU, memory and network capacity',
          'Workload sizing and lifecycle',
        ],
        'Amazon Machine Images (AMIs)': [
          'Image contents',
          'Region and architecture compatibility',
          'Image provenance and versions',
        ],
        'Key pairs': [
          'Public key placement',
          'Private key custody',
          'Login identity and recovery options',
        ],
        'User data': [
          'First boot initialization',
          'Cloud-init execution and logs',
          'Repeatable setup and error handling',
        ],
        'EBS volumes and snapshots': [
          'Volume types and performance',
          'Device attachment and mounting',
          'Volume lifecycle and deletion',
          'Snapshot recovery',
        ],
        'S3 buckets and objects': [
          'Bucket naming and regions',
          'Objects, keys and prefixes',
          'Object metadata and storage classes',
        ],
        'S3 bucket policies': [
          'Principals and actions',
          'Bucket vs object permissions',
          'Block Public Access',
          'Cross-account access',
        ],
        'S3 versioning': [
          'Version IDs',
          'Delete markers',
          'Restoring older objects',
          'Storage impact',
        ],
        'S3 lifecycle rules': [
          'Transition rules',
          'Expiration rules',
          'Noncurrent versions and incomplete uploads',
        ],
      },
      'AWS networking': {
        'Virtual private clouds (VPCs)': [
          'Address ranges and isolation',
          'VPC DNS settings',
          'Network interfaces',
        ],
        'Public and private subnets': [
          'Subnet CIDR blocks',
          'Availability Zone placement',
          'Internet routes and public addresses',
        ],
        'Route tables': [
          'Subnet associations',
          'Destination prefixes',
          'Local routes and gateway targets',
        ],
        'Security groups': [
          'Interface-level rules',
          'Inbound and outbound allowances',
          'Stateful responses',
          'Referencing other groups',
        ],
        'Network ACLs (NACLs)': [
          'Subnet-level rules',
          'Rule numbers and ordering',
          'Stateless filtering and return ports',
        ],
        'Internet gateways': [
          'Gateway attachment',
          'Public addressing',
          'Default routes and inbound reachability',
        ],
        'NAT gateways': [
          'Private subnet egress',
          'Public NAT routing',
          'Availability and cost implications',
        ],
      },
      'Managed services': {
        'RDS databases and backups': [
          'Database engines and endpoints',
          'Subnet groups and connectivity',
          'Automated backups',
          'Point-in-time recovery',
        ],
        'RDS Multi-AZ': [
          'Standby placement',
          'Automatic failover',
          'Failover vs read scaling',
        ],
        'Application Load Balancer (ALB)': [
          'Listeners and certificates',
          'Host and path rules',
          'Target groups and health checks',
        ],
        'Auto Scaling': [
          'Launch templates',
          'Minimum, desired and maximum capacity',
          'Scaling policies and replacement',
        ],
        'Route 53': [
          'Hosted zones and records',
          'Alias targets',
          'Routing policies and health checks',
        ],
        'CloudWatch metrics': [
          'Namespaces and dimensions',
          'Statistics and periods',
          'Custom vs service metrics',
        ],
        'CloudWatch logs': [
          'Log groups and streams',
          'Retention settings',
          'Log queries and metric filters',
        ],
        'CloudWatch alarms': [
          'Thresholds and evaluation windows',
          'Alarm states',
          'Missing data and notifications',
        ],
        'Lambda basics': [
          'Events and handlers',
          'Execution roles',
          'Memory and timeout settings',
          'Invocation logs',
        ],
      },
      'Cloud architecture': {
        'High availability across zones': [
          'Single points of failure',
          'Redundant compute and data',
          'Traffic redistribution',
        ],
        'Scalability': [
          'Vertical vs horizontal scaling',
          'Stateless design',
          'Bottlenecks and quotas',
        ],
        'Fault tolerance': [
          'Redundancy vs recovery',
          'Graceful degradation',
          'Retries, backoff and timeouts',
        ],
        'Dependencies and failure points': [
          'Dependency diagrams',
          'Shared dependencies',
          'Cascading failures and isolation',
        ],
        'Cost, security, performance and reliability trade-offs': [
          'Availability targets',
          'Latency vs cost',
          'Security boundaries',
          'Operational complexity',
        ],
      },
    },
  },
  {
    title: 'Core DevOps',
    groups: {
      'Containers & Docker': {
        'Images and containers': [
          'Immutable image layers',
          'Writable container layer',
          'Process isolation',
          'Container lifecycle',
        ],
        'Dockerfiles': [
          'Build context and ignore files',
          'Base images',
          'Build layers and cache',
          'Entrypoint and default arguments',
        ],
        'Registries': [
          'Repositories and tags',
          'Image digests',
          'Push, pull and authentication',
        ],
        'Container networking': [
          'Bridge networks',
          'Container DNS',
          'Published vs internal ports',
          'Container vs host localhost',
        ],
        'Volumes': [
          'Named volumes vs bind mounts',
          'Mount paths and ownership',
          'Persistence across recreation',
        ],
        'Multi-container applications with Docker Compose': [
          'Services and dependencies',
          'Environment configuration',
          'Shared networks and volumes',
          'Startup order vs readiness',
        ],
      },
      'Infrastructure as code': {
        'Terraform and OpenTofu basics': [
          'Declarative configuration',
          'HCL syntax',
          'Initialization and dependency locks',
        ],
        'Providers': [
          'Provider sources and versions',
          'Region and authentication settings',
          'Provider aliases',
        ],
        'Resources and dependencies': [
          'Resources vs data sources',
          'References and dependency graphs',
          'Explicit dependencies',
        ],
        'Variables and outputs': [
          'Input types and defaults',
          'Local values',
          'Outputs between modules',
          'Sensitive values',
        ],
        'Plan, apply and destroy': [
          'Previewing changes',
          'Updates vs replacements',
          'Applying a reviewed plan',
          'Cleanup and drift',
        ],
        'State and remote state': [
          'Resource identity',
          'Remote backends',
          'Locking and concurrent changes',
          'Sensitive state data',
        ],
        'Simple modules': [
          'Module inputs and outputs',
          'Root vs child modules',
          'Module sources and versions',
        ],
      },
      'Configuration management': {
        'Ansible inventories': [
          'Hosts and groups',
          'Connection settings',
          'Inventory targeting',
        ],
        'Playbooks': [
          'Plays and tasks',
          'Execution order',
          'Handlers and notifications',
        ],
        'Modules': [
          'Module parameters',
          'Desired state',
          'Return values and changed status',
        ],
        'Idempotency': [
          'Repeatable runs',
          'Change detection',
          'Check and diff modes',
        ],
        'Variables': [
          'Host and group variables',
          'Precedence',
          'Templates and facts',
        ],
        'Roles': [
          'Role layout',
          'Defaults, tasks and handlers',
          'Role reuse',
        ],
      },
      'CI/CD': {
        'Pipelines and GitHub Actions': [
          'Workflow files and triggers',
          'Jobs, steps and runners',
          'Job dependencies and permissions',
        ],
        'Automated testing': [
          'Unit vs integration tests',
          'Test environments',
          'Failure reports and quality gates',
        ],
        'Build artifacts': [
          'Build outputs and versions',
          'Artifact storage and retention',
          'Promotion between environments',
        ],
        'Build and deployment stages': [
          'Build once and deploy',
          'Environment approvals',
          'Deployment verification',
        ],
        'Rolling deployments': [
          'Batch replacement',
          'Unavailable capacity',
          'Readiness checks',
        ],
        'Blue-green deployments': [
          'Parallel environments',
          'Traffic switching',
          'Fallback to the previous release',
        ],
        'Rollback basics': [
          'Known good versions',
          'Rollback triggers',
          'Compatibility with existing data',
        ],
      },
      'Kubernetes': {
        'Pods': [
          'Containers in a pod',
          'Shared networking and storage',
          'Pod phases and restarts',
        ],
        'Deployments': [
          'ReplicaSets and desired state',
          'Selectors and labels',
          'Rollouts and rollback',
        ],
        'Services': [
          'ClusterIP, NodePort and LoadBalancer',
          'Service discovery',
          'Ports and endpoints',
        ],
        'ConfigMaps': [
          'Configuration keys',
          'Environment injection',
          'Mounted configuration files',
        ],
        'Secrets': [
          'Secret references',
          'Encoding vs encryption',
          'Access controls and mounted secrets',
        ],
        'Namespaces': [
          'Resource scope',
          'Naming and isolation',
          'Namespace quotas',
        ],
        'Readiness and liveness probes': [
          'Startup probes',
          'Readiness and traffic routing',
          'Liveness and restarts',
        ],
        'Volumes': [
          'Temporary volumes',
          'Persistent volumes and claims',
          'Storage classes',
        ],
        'Ingress': [
          'Ingress controllers',
          'Host and path routing',
          'TLS settings',
        ],
        'Troubleshooting with logs, describe and events': [
          'Container and previous logs',
          'Resource status and conditions',
          'Scheduling and image pull events',
        ],
        'Helm install, upgrade and values': [
          'Charts and releases',
          'Values overrides',
          'Release history and rollback',
        ],
      },
      'Monitoring & observability': {
        'Metrics': [
          'Counters, gauges and histograms',
          'Labels and cardinality',
          'Rates and percentiles',
        ],
        'Logs': [
          'Log formats and levels',
          'Collection and retention',
          'Filtering and correlation',
        ],
        'Dashboards': [
          'Latency, traffic, errors and saturation',
          'Time windows and aggregation',
          'Service vs infrastructure views',
        ],
        'Alerts': [
          'Symptoms vs causes',
          'Threshold persistence',
          'Severity and routing',
        ],
        'Prometheus': [
          'Scrape targets and exporters',
          'Time series and labels',
          'Basic PromQL',
        ],
        'Grafana': [
          'Data sources',
          'Panels and queries',
          'Dashboard variables',
        ],
      },
      'Secrets management': {
        'Keeping secrets out of code and Git': [
          'Secret injection',
          'Ignored files and tracked history',
          'Log redaction and rotation',
        ],
        'Environment-based secrets': [
          'Runtime injection',
          'Process exposure',
          'Environment separation',
        ],
        'AWS Secrets Manager': [
          'Secret versions',
          'Access policies',
          'Rotation',
        ],
        'SSM Parameter Store': [
          'Parameter hierarchy',
          'SecureString and KMS',
          'Access scope',
        ],
      },
      'Backups, disaster recovery & availability': {
        'Backup strategies': [
          'Full and incremental backups',
          'Snapshots and consistency',
          'Retention and storage separation',
        ],
        'Restore testing': [
          'Isolated restore environments',
          'Integrity checks',
          'Recovery timing',
        ],
        'Recovery time objective (RTO)': [
          'Maximum acceptable downtime',
          'Recovery stages',
          'Measured restoration time',
        ],
        'Recovery point objective (RPO)': [
          'Acceptable data loss',
          'Backup frequency',
          'Replication lag',
        ],
        'High availability and failover in practice': [
          'Failure detection',
          'Redundant service instances',
          'Failover and recovery validation',
        ],
      },
    },
  },
  {
    title: 'Advanced & professional topics',
    groups: {
      'Advanced AWS networking': {
        'VPC peering': [
          'CIDR overlap',
          'Route configuration',
          'Non-transitive connectivity',
        ],
        'Transit Gateway': [
          'Attachments and route tables',
          'Route propagation',
          'Network segmentation',
        ],
        'VPC endpoints': [
          'Gateway vs interface endpoints',
          'Private DNS',
          'Endpoint policies',
        ],
        'VPN': [
          'Site-to-site tunnels',
          'Customer gateways',
          'Static vs dynamic routing',
        ],
        'Direct Connect': [
          'Dedicated connectivity',
          'Virtual interfaces',
          'Redundant connections',
        ],
      },
      'AWS governance': {
        'Cross-account roles': [
          'Trust relationships',
          'Role assumption and session policies',
          'External IDs',
        ],
        'Permissions boundaries': [
          'Maximum permissions',
          'Intersection with identity policies',
          'Delegated administration',
        ],
        'AWS Organizations': [
          'Organizational units',
          'Member accounts',
          'Consolidated billing',
        ],
        'Service control policies (SCPs)': [
          'Policy inheritance',
          'Permission guardrails',
          'Implicit vs explicit restrictions',
        ],
      },
      'Advanced AWS services': {
        'Lambda event sources and concurrency': [
          'Event source mappings',
          'Batch retries',
          'Reserved and provisioned concurrency',
        ],
        'DynamoDB': [
          'Partition and sort keys',
          'Secondary indexes',
          'Capacity and consistency',
        ],
        'Aurora': [
          'Cluster storage',
          'Writer and reader endpoints',
          'Failover',
        ],
        'Read replicas': [
          'Asynchronous replication',
          'Read scaling',
          'Replica lag and promotion',
        ],
        'CloudFront': [
          'Origins and edge locations',
          'Cache keys and TTLs',
          'Invalidation and origin access',
        ],
        'ECS': [
          'Task definitions and services',
          'Fargate vs EC2',
          'Task roles',
        ],
        'EKS': [
          'Managed control plane',
          'Worker nodes and node groups',
          'Cluster identity and networking',
        ],
      },
      'Multi-region architecture & recovery': {
        'Multi-region design': [
          'Active-passive vs active-active',
          'Regional data placement',
          'Replication and consistency',
        ],
        'Multi-region failover': [
          'Health-based routing',
          'Traffic cutover',
          'Data reconciliation and failback',
        ],
        'Designing for RTO and RPO': [
          'Backup and restore vs pilot light',
          'Warm standby',
          'Recovery targets vs running costs',
        ],
        'Disaster recovery drills': [
          'Failure scenarios',
          'Recovery runbooks',
          'Timing and post-drill review',
        ],
      },
      'FinOps & cost optimization': {
        'Cost allocation': [
          'Tagging standards',
          'Shared cost allocation',
          'Showback and chargeback',
        ],
        'Savings Plans': [
          'Spend commitments',
          'Coverage and utilization',
          'Break-even analysis',
        ],
        'Reservations': [
          'Instance scope and term',
          'Payment options',
          'Capacity vs discount',
        ],
        'Rightsizing': [
          'Utilization trends',
          'Resource headroom',
          'Performance validation',
        ],
        'Spot instances': [
          'Interruption behavior',
          'Instance diversification',
          'Fault-tolerant workloads',
        ],
      },
      'Advanced containers': {
        'Multi-stage builds': [
          'Build vs runtime stages',
          'Artifact copying',
          'Reusing stages',
        ],
        'Image size optimization': [
          'Layer contents',
          'Minimal base images',
          'Build context and caching',
        ],
        'Container hardening': [
          'Non-root users',
          'Linux capabilities',
          'Read-only filesystems and image provenance',
        ],
      },
      'Advanced infrastructure as code': {
        'Multiple environments': [
          'Separate backends',
          'Environment-specific inputs',
          'Promotion workflows',
        ],
        'Advanced modules': [
          'Composition and interfaces',
          'Module versioning',
          'Refactoring without recreation',
        ],
        'Policy as code': [
          'Policy rules',
          'Plan evaluation',
          'Enforcement and exceptions',
        ],
        'IaC testing': [
          'Static validation',
          'Plan assertions',
          'Isolated integration tests',
        ],
      },
      'Advanced Ansible': {
        'Ansible Vault': [
          'Encrypted variables and files',
          'Vault identities',
          'Password management',
        ],
        'Dynamic inventory': [
          'Inventory plugins',
          'Cloud metadata',
          'Dynamic host groups',
        ],
        'Complex role design': [
          'Role dependencies',
          'Conditional tasks',
          'Reusable collections',
        ],
      },
      'Advanced CI/CD': {
        'Blue-green and canary rollouts': [
          'Traffic weights',
          'Health gates',
          'Automatic rollback',
        ],
        'Reusable workflows': [
          'Inputs and outputs',
          'Secret passing',
          'Version pinning',
        ],
        'Self-hosted runners': [
          'Runner isolation',
          'Scaling and cleanup',
          'Job permissions',
        ],
        'Pipeline optimization': [
          'Dependency caching',
          'Parallel jobs',
          'Selective execution',
        ],
      },
      'Kubernetes administration': {
        'Role-based access control (RBAC)': [
          'Roles and ClusterRoles',
          'Bindings and service accounts',
          'Permission scope',
        ],
        'StatefulSets': [
          'Stable identities',
          'Persistent volume templates',
          'Ordered rollout',
        ],
        'Network policies': [
          'Pod and namespace selectors',
          'Ingress and egress policies',
          'Network plugin support',
        ],
        'Autoscaling': [
          'Horizontal pod scaling',
          'Resource requests and metrics',
          'Node scaling',
        ],
        'Operators and CRDs': [
          'Custom resources',
          'Controllers and reconciliation',
          'Operator lifecycle',
        ],
        'Writing Helm charts': [
          'Templates and helpers',
          'Values schemas',
          'Chart dependencies and testing',
        ],
        'Cluster administration': [
          'Node maintenance',
          'Cluster upgrades',
          'Control plane and data recovery',
        ],
        'Managed Kubernetes on EKS': [
          'Managed node groups',
          'Add-ons and upgrades',
          'Shared operational responsibilities',
        ],
      },
      'Advanced observability': {
        'PromQL': [
          'Rate calculations',
          'Vector matching',
          'Histogram quantiles',
        ],
        'Centralized logging with Loki or ELK': [
          'Log agents and ingestion',
          'Labels vs indexes',
          'Queries and retention',
        ],
        'Distributed tracing': [
          'Spans and trace context',
          'Sampling',
          'Cross-service latency',
        ],
        'OpenTelemetry': [
          'Instrumentation',
          'Collectors and exporters',
          'Correlating signals',
        ],
      },
      'Advanced secrets': {
        'HashiCorp Vault': [
          'Authentication methods',
          'Policies and paths',
          'Secret engines',
        ],
        'Secret rotation': [
          'Credential lifetimes',
          'Overlapping versions',
          'Rotation failure handling',
        ],
        'Dynamic secrets': [
          'On-demand credentials',
          'Leases and renewal',
          'Revocation',
        ],
      },
      'Site reliability engineering (SRE)': {
        'Service level indicators (SLIs)': [
          'User-visible outcomes',
          'Good vs total events',
          'Availability and latency measurements',
        ],
        'Service level objectives (SLOs)': [
          'Service targets',
          'Rolling measurement windows',
          'Stakeholder expectations',
        ],
        'Error budgets': [
          'Allowed failure rate',
          'Burn rate',
          'Release decisions',
        ],
        'Incident management': [
          'Triage and severity',
          'Incident roles',
          'Communication and recovery',
        ],
        'Postmortems': [
          'Timeline and impact',
          'Contributing factors',
          'Follow-up actions',
        ],
      },
      'DevSecOps': {
        'Vulnerability scanning': [
          'Dependency and container findings',
          'Severity and reachability',
          'Remediation priorities',
        ],
        'Secure pipelines': [
          'Workflow permissions',
          'Protected environments',
          'Short-lived deployment identity',
        ],
        'Software supply chain security': [
          'Dependency integrity',
          'Software bills of materials',
          'Artifact signing and provenance',
        ],
      },
      'Engineering practices': {
        'GitOps': [
          'Git as desired state',
          'Reconciliation and drift',
          'Pull-based delivery and rollback',
        ],
        'Platform engineering': [
          'Internal developer platforms',
          'Self-service workflows',
          'Standard templates and guardrails',
        ],
        'Azure fundamentals': [
          'Subscriptions and resource groups',
          'Azure VMs and virtual networks',
          'Blob Storage and Entra ID',
        ],
        'Google Cloud (GCP) fundamentals': [
          'Projects and IAM',
          'Compute Engine and VPCs',
          'Cloud Storage',
        ],
        'AI-assisted engineering and operations': [
          'AI-assisted log analysis',
          'Validating suggestions',
          'Data privacy and human oversight',
        ],
        'Technical documentation': [
          'Architecture diagrams',
          'Operational runbooks',
          'Decision records',
        ],
        'Change management': [
          'Risk review and approval',
          'Maintenance windows',
          'Change validation and rollback',
        ],
        'Technical communication': [
          'Incident updates',
          'Shift handovers',
          'Explaining trade-offs to different audiences',
        ],
      },
    },
  },
];
