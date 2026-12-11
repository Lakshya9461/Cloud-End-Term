/* Practice, Diagrams, Flashcards, Cheat Sheets, Mock Tests & Coverage Checklist */
window.CLOUD_DATA = window.CLOUD_DATA || {};

window.CLOUD_DATA.diagrams = [
  {
    id: 'diag-deployment-models',
    unit: 'Unit 3',
    title: 'Cloud Deployment Models (Public, Private, Hybrid, Community & Multi-Cloud)',
    caption: 'Click any deployment model to inspect tenancy, ownership, and ideal workloads.',
    nodes: {
      pub: { label: 'Public Cloud', detail: 'Multi-tenant infrastructure owned by a CSP (AWS, Azure, GCP) over the Internet. Lowest upfront cost, highest elasticity.' },
      priv: { label: 'Private Cloud', detail: 'Single-tenant dedicated infrastructure for one organization (OpenStack, VMware Cloud Foundation). Maximum control & compliance.' },
      hyb: { label: 'Hybrid Cloud', detail: 'Connects Private + Public via VPN/Direct Connect (AWS Outposts, Azure Arc) for workload mobility & cloud bursting.' },
      comm: { label: 'Community Cloud', detail: 'Shared by organizations with common security/regulatory needs (e.g., AWS GovCloud, hospital HIPAA consortiums).' },
      multi: { label: 'Multi-Cloud', detail: 'Using 2+ distinct Public CSPs (e.g., AWS + GCP) to avoid vendor lock-in and pick best-of-breed services.' }
    },
    svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="pub"><rect x="14" y="20" width="136" height="150" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="82" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Public Cloud</text><text x="82" y="78" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Multi-tenant</text><text x="82" y="96" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Pay-as-you-go</text><text x="82" y="130" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">AWS · Azure · GCP</text></g>
      <g class="diag-node" data-node="priv"><rect x="162" y="20" width="136" height="150" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="230" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Private Cloud</text><text x="230" y="78" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Single-tenant</text><text x="230" y="96" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">High CapEx + Security</text><text x="230" y="130" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">OpenStack · vSphere</text></g>
      <g class="diag-node" data-node="hyb"><rect x="310" y="20" width="140" height="150" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="380" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Hybrid Cloud</text><text x="380" y="78" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Private + Public</text><text x="380" y="96" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Cloud Bursting</text><text x="380" y="130" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">Outposts · Anthos</text></g>
      <g class="diag-node" data-node="comm"><rect x="462" y="20" width="138" height="150" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="531" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Community</text><text x="531" y="78" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Shared Consortium</text><text x="531" y="96" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">HIPAA / Gov Rules</text><text x="531" y="130" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">AWS GovCloud</text></g>
      <g class="diag-node" data-node="multi"><rect x="612" y="20" width="134" height="150" rx="8" fill="var(--plum-soft)" stroke="var(--plum)"/><text x="679" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--plum)">Multi-Cloud</text><text x="679" y="78" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">2+ Public CSPs</text><text x="679" y="96" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">No Lock-in</text><text x="679" y="130" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">AWS + GCP + Azure</text></g>
    </svg>`
  },
  {
    id: 'diag-hypervisors',
    unit: 'Unit 4',
    title: 'Type 1 (Bare-Metal) vs. Type 2 (Hosted) vs. KVM Architecture',
    caption: 'Click any hypervisor architecture to inspect scheduling, overhead, and security surface.',
    nodes: {
      t1: { label: 'Type 1 (Bare-Metal) Hypervisor', detail: 'Runs directly on physical hardware (ESXi, Xen, Hyper-V). Lower overhead, smaller attack surface, used in cloud datacenters.' },
      t2: { label: 'Type 2 (Hosted) Hypervisor', detail: 'Runs as an app atop a Host OS (VirtualBox, VMware Workstation). Higher overhead, larger attack surface, used on desktops.' },
      kvm: { label: 'KVM (Linux-Kernel-Integrated)', detail: 'Loads kvm.ko into the Linux kernel; VMs run as Linux threads scheduled by CFS with Intel VT-x/AMD-V. Classified as Type-1-like.' }
    },
    svg: `<svg viewBox="0 0 760 210" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="t1"><rect x="16" y="16" width="230" height="178" rx="10" fill="var(--surface)" stroke="var(--emerald)"/><text x="131" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Type 1: Bare-Metal</text><rect x="34" y="56" width="90" height="36" rx="5" fill="var(--bg-subtle)"/><text x="79" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">VM 1</text><rect x="138" y="56" width="90" height="36" rx="5" fill="var(--bg-subtle)"/><text x="183" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">VM 2</text><rect x="34" y="102" width="194" height="36" rx="5" fill="var(--emerald-soft)"/><text x="131" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="var(--emerald)">Hypervisor (ESXi/Xen)</text><rect x="34" y="146" width="194" height="32" rx="5" fill="var(--accent-soft)"/><text x="131" y="166" text-anchor="middle" font-size="10.5" fill="var(--accent-ink)">Physical Hardware</text></g>
      <g class="diag-node" data-node="t2"><rect x="265" y="16" width="230" height="178" rx="10" fill="var(--surface)" stroke="var(--amber)"/><text x="380" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Type 2: Hosted</text><rect x="283" y="52" width="194" height="28" rx="5" fill="var(--bg-subtle)"/><text x="380" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">VM 1 · VM 2</text><rect x="283" y="86" width="194" height="30" rx="5" fill="var(--amber-soft)"/><text x="380" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber)">Hypervisor (VirtualBox)</text><rect x="283" y="122" width="194" height="28" rx="5" fill="var(--bg-subtle)"/><text x="380" y="140" text-anchor="middle" font-size="10.5" fill="var(--ink-secondary)">Host OS (Win / macOS)</text><rect x="283" y="156" width="194" height="26" rx="5" fill="var(--accent-soft)"/><text x="380" y="173" text-anchor="middle" font-size="10" fill="var(--accent-ink)">Physical Hardware</text></g>
      <g class="diag-node" data-node="kvm"><rect x="514" y="16" width="230" height="178" rx="10" fill="var(--surface)" stroke="var(--accent)"/><text x="629" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">KVM (Linux Integrated)</text><rect x="532" y="56" width="90" height="36" rx="5" fill="var(--bg-subtle)"/><text x="577" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">VM Process</text><rect x="636" y="56" width="90" height="36" rx="5" fill="var(--bg-subtle)"/><text x="681" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">VM Process</text><rect x="532" y="102" width="194" height="36" rx="5" fill="var(--accent-soft)"/><text x="629" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink)">Linux Kernel + kvm.ko (CFS)</text><rect x="532" y="146" width="194" height="32" rx="5" fill="var(--emerald-soft)"/><text x="629" y="166" text-anchor="middle" font-size="10.5" fill="var(--emerald)">Intel VT-x / AMD-V HW</text></g>
    </svg>`
  },
  {
    id: 'diag-storage-paradigms',
    unit: 'Unit 5',
    title: 'Cloud Storage Paradigms: Block vs. File vs. Object',
    caption: 'Click any storage paradigm to inspect its protocol, mutability, and cloud exemplars.',
    nodes: {
      blk: { label: 'Block Storage (AWS EBS)', detail: 'Fixed 512B–4KB blocks over iSCSI/FC/NVMe-oF. Supports random in-place updates; formatted as ext4/XFS/NTFS for OS & DBs.' },
      fil: { label: 'File Storage (AWS EFS / FSx)', detail: 'Hierarchical POSIX folder tree mounted over NFSv3/v4 or SMB. Multi-reader/writer concurrency with file locking.' },
      obj: { label: 'Object Storage (Amazon S3 / Swift)', detail: 'Flat bucket namespace (Key + Data + Metadata) accessed via HTTP REST APIs. Immutable (full overwrite), exabyte scale.' }
    },
    svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="blk"><rect x="16" y="18" width="230" height="148" rx="8" fill="var(--surface)" stroke="var(--accent)"/><text x="131" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-ink)">Block Storage</text><text x="131" y="68" text-anchor="middle" font-size="10.5" fill="var(--ink)">[Blk0] [Blk1] [Blk2] [Blk3]</text><text x="131" y="94" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">iSCSI · FC · NVMe-oF</text><text x="131" y="114" text-anchor="middle" font-size="10" fill="var(--emerald)">In-place updates: YES</text><text x="131" y="142" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">EBS · Managed Disks</text></g>
      <g class="diag-node" data-node="fil"><rect x="265" y="18" width="230" height="148" rx="8" fill="var(--surface)" stroke="var(--emerald)"/><text x="380" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--emerald)">File Storage</text><text x="380" y="68" text-anchor="middle" font-size="10.5" fill="var(--ink)">/root/folder/file.txt</text><text x="380" y="94" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">NFSv3/v4 · SMB (POSIX)</text><text x="380" y="114" text-anchor="middle" font-size="10" fill="var(--emerald)">Multi-VM Mount: YES</text><text x="380" y="142" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">AWS EFS · Azure Files</text></g>
      <g class="diag-node" data-node="obj"><rect x="514" y="18" width="230" height="148" rx="8" fill="var(--surface)" stroke="var(--amber)"/><text x="629" y="44" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--amber)">Object Storage</text><text x="629" y="68" text-anchor="middle" font-size="10.5" fill="var(--ink)">Bucket → Key + Data + Meta</text><text x="629" y="94" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">HTTP/HTTPS REST API</text><text x="629" y="114" text-anchor="middle" font-size="10" fill="var(--crimson)">Immutable (Overwrite only)</text><text x="629" y="142" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">Amazon S3 · GCS · Swift</text></g>
    </svg>`
  },
  {
    id: 'diag-cloud-arch',
    unit: 'Unit 3',
    title: 'Cloud Computing Architecture (Front-End ↔ Back-End)',
    caption: 'Click any component to inspect how client requests flow through the API Gateway into the 5 Back-End subsystems.',
    nodes: {
      client: { label: 'Client Devices & UI', detail: 'Thin clients, browsers, mobile apps, or CLI tools consuming cloud services over HTTP/HTTPS.' },
      apigw: { label: 'API Gateway / Router', detail: 'Front-end entry point handling traffic routing, protocol conversion, rate limiting, and initial auth.' },
      sec: { label: 'Security Subsystem', detail: 'Back-end IAM (AuthN/AuthZ), TLS encryption, firewalls, and compliance enforcement.' },
      mgmt: { label: 'Management System', detail: 'Automates resource provisioning, dynamic auto-scaling, health monitoring, and usage billing.' },
      hyp: { label: 'Hypervisor Layer', detail: 'Abstracts physical CPU, RAM, storage, and NICs into isolated VMs (KVM, ESXi, Hyper-V).' },
      vcs: { label: 'Virtual Compute & Storage', detail: 'Compute instances (EC2) and distributed storage engines (S3, HDFS, EBS).' },
      rt: { label: 'Runtime Environment', detail: 'Container engines (Docker, Kubernetes) and language execution runtimes.' }
    },
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="14" width="215" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="117" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">FRONT-END (Client Side)</text>
      <g class="diag-node" data-node="client"><rect x="28" y="54" width="179" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="117" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Client Devices &amp; UI</text><text x="117" y="100" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Browser · Mobile · CLI</text></g>
      <g class="diag-node" data-node="apigw"><rect x="28" y="144" width="179" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="117" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">API Gateway / Router</text><text x="117" y="190" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Routing · Auth · TLS</text></g>
      <path d="M117 116 L117 144" stroke="var(--accent)" stroke-width="2" marker-end="url(#arr)"/>
      <path d="M207 175 L268 175" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="4 3"/>
      <text x="237" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber)">HTTPS</text>

      <rect x="268" y="14" width="482" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="509" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">BACK-END (Cloud Provider Side)</text>
      <g class="diag-node" data-node="sec"><rect x="286" y="54" width="210" height="52" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="391" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Security Subsystem</text><text x="391" y="95" text-anchor="middle" font-size="10" fill="var(--ink-muted)">IAM · Firewalls · Encryption</text></g>
      <g class="diag-node" data-node="mgmt"><rect x="518" y="54" width="214" height="52" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="625" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Management System</text><text x="625" y="95" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Provisioning · Scaling · Billing</text></g>
      <g class="diag-node" data-node="rt"><rect x="286" y="122" width="210" height="54" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="391" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Runtime Environment</text><text x="391" y="163" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Docker · Kubernetes</text></g>
      <g class="diag-node" data-node="vcs"><rect x="518" y="122" width="214" height="54" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="625" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Virtual Compute &amp; Storage</text><text x="625" y="163" text-anchor="middle" font-size="10" fill="var(--ink-muted)">EC2 · S3 · HDFS</text></g>
      <g class="diag-node" data-node="hyp"><rect x="286" y="190" width="446" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="509" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Hypervisor &amp; Physical Infrastructure</text><text x="509" y="229" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">KVM · VMware ESXi · Hyper-V · Bare-Metal Servers</text></g>
    </svg>`
  },
  {
    id: 'diag-service-models',
    unit: 'Unit 3',
    title: 'Cloud Service Models - Who Manages What?',
    caption: 'Click any service model column to inspect user vs. provider responsibilities.',
    nodes: {
      onprem: { label: 'On-Premises', detail: 'User manages 100% of the stack: Hardware, Hypervisor, OS, Middleware, Runtime, Data, and Application Code.' },
      iaas: { label: 'IaaS (e.g., AWS EC2)', detail: 'Provider manages Hardware + Hypervisor. User manages OS, firewall rules, Middleware, Runtime, Data, and App.' },
      paas: { label: 'PaaS (e.g., App Engine, Heroku)', detail: 'Provider manages down to Runtime. User manages only Application Code and Data & Access.' },
      faas: { label: 'FaaS / Serverless (e.g., AWS Lambda)', detail: 'Provider manages even app server lifecycle; User writes granular Functions + Data, billed per millisecond.' },
      saas: { label: 'SaaS (e.g., Google Workspace, M365)', detail: 'Provider manages everything including Application Code. User still owns Data Governance & Access Rights!' }
    },
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="onprem"><rect x="16" y="20" width="132" height="210" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="82" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">On-Premises</text><rect x="26" y="58" width="112" height="158" rx="6" fill="var(--amber-soft)"/><text x="82" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--amber)">USER: All 7 Layers</text></g>
      <g class="diag-node" data-node="iaas"><rect x="164" y="20" width="132" height="210" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="230" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">IaaS</text><rect x="174" y="58" width="112" height="96" rx="6" fill="var(--amber-soft)"/><text x="230" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--amber)">USER: OS → App</text><rect x="174" y="158" width="112" height="58" rx="6" fill="var(--accent-soft)"/><text x="230" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-ink)">CSP: HW + Hypervisor</text></g>
      <g class="diag-node" data-node="paas"><rect x="312" y="20" width="132" height="210" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="378" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">PaaS</text><rect x="322" y="58" width="112" height="54" rx="6" fill="var(--amber-soft)"/><text x="378" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="var(--amber)">USER: App + Data</text><rect x="322" y="116" width="112" height="100" rx="6" fill="var(--accent-soft)"/><text x="378" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-ink)">CSP: OS + Runtime</text></g>
      <g class="diag-node" data-node="faas"><rect x="460" y="20" width="132" height="210" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="526" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">FaaS</text><rect x="470" y="58" width="112" height="44" rx="6" fill="var(--amber-soft)"/><text x="526" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber)">USER: Function+Data</text><rect x="470" y="106" width="112" height="110" rx="6" fill="var(--accent-soft)"/><text x="526" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-ink)">CSP: Scale-to-Zero</text></g>
      <g class="diag-node" data-node="saas"><rect x="608" y="20" width="136" height="210" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="676" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">SaaS</text><rect x="618" y="58" width="116" height="32" rx="6" fill="var(--amber-soft)"/><text x="676" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber)">USER: Data &amp; Access</text><rect x="618" y="94" width="116" height="122" rx="6" fill="var(--accent-soft)"/><text x="676" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-ink)">CSP: App → Hardware</text></g>
    </svg>`
  },
  {
    id: 'diag-cpu-virt',
    unit: 'Unit 4',
    title: 'x86 Privilege Rings vs. Intel VT-x / AMD-V Hardware Virtualization',
    caption: 'Click a mode to see why early x86 Ring Deprivileging failed (SGDT) and how VT-x solved it.',
    nodes: {
      ring0: { label: 'Ring Deprivileging (Legacy x86)', detail: 'Hypervisor runs in Ring 0, Guest OS pushed to Ring 1. Early x86 instructions like SGDT were sensitive but unprivileged, no trap occurred!' },
      vmxroot: { label: 'VMX Root Mode (VT-x / AMD-V)', detail: 'Hypervisor runs in Ring 0 of VMX Root Operation with full hardware control. Handles VM-Exits cleanly.' },
      vmxnonroot: { label: 'VMX Non-Root Mode (Guest)', detail: 'Guest OS runs in its own Ring 0 inside VMX Non-Root! Sensitive instructions trigger automatic hardware VM-Exit to Hypervisor.' }
    },
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="ring0"><rect x="16" y="20" width="230" height="180" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/><text x="131" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--crimson)">Problem: Early x86 Deprivileging</text><rect x="36" y="60" width="190" height="34" rx="6" fill="var(--accent-soft)"/><text x="131" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-ink)">Ring 0: Hypervisor</text><rect x="36" y="102" width="190" height="34" rx="6" fill="var(--amber-soft)"/><text x="131" y="123" text-anchor="middle" font-size="11" font-weight="700" fill="var(--amber)">Ring 1: Guest OS (SGDT no trap!)</text><rect x="36" y="144" width="190" height="34" rx="6" fill="var(--bg-subtle)"/><text x="131" y="165" text-anchor="middle" font-size="11" fill="var(--ink-secondary)">Ring 3: Guest Apps</text></g>
      <g class="diag-node" data-node="vmxroot"><rect x="272" y="20" width="225" height="180" rx="10" fill="var(--surface)" stroke="var(--emerald)"/><text x="384" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">VT-x: VMX Root Operation</text><rect x="292" y="72" width="185" height="58" rx="6" fill="var(--emerald-soft)"/><text x="384" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="var(--emerald)">Ring 0: Hypervisor / VMM</text><text x="384" y="116" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Handles VM-Exit &amp; schedules</text></g>
      <g class="diag-node" data-node="vmxnonroot"><rect x="520" y="20" width="224" height="180" rx="10" fill="var(--surface)" stroke="var(--accent)"/><text x="632" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">VT-x: VMX Non-Root Operation</text><rect x="540" y="68" width="184" height="44" rx="6" fill="var(--accent-soft)"/><text x="632" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-ink)">Guest Ring 0: Guest OS</text><rect x="540" y="124" width="184" height="44" rx="6" fill="var(--bg-subtle)"/><text x="632" y="150" text-anchor="middle" font-size="11" fill="var(--ink-secondary)">Guest Ring 3: Guest Apps</text></g>
      <text x="508" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber)">VM-Exit ←</text>
      <text x="508" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="var(--emerald)">→ VM-Entry</text>
    </svg>`
  },
  {
    id: 'diag-live-migration',
    unit: 'Unit 4',
    title: '4-Step Pre-Copy Live VM Migration Algorithm',
    caption: 'Click any phase to inspect how VMware vMotion / KVM migrates a running VM with ~20ms pause.',
    nodes: {
      s1: { label: '1. Executing on Source', detail: 'VM runs normally on Source Host serving live traffic with active CPU and RAM.' },
      s2: { label: '2. Iterative Pre-Copy', detail: 'Hypervisor copies RAM pages over network while tracking modified (dirty) pages and re-copying them in iterative rounds.' },
      s3: { label: '3. Stop-and-Copy (~20ms)', detail: 'Source VM briefly pauses; remaining dirty pages, CPU registers, and device state are transferred consistently.' },
      s4: { label: '4. Resume on Destination', detail: 'Destination host restores execution state and takes over; source VM is deactivated.' }
    },
    svg: `<svg viewBox="0 0 760 160" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="s1"><rect x="14" y="28" width="166" height="100" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="97" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">1. Source Active</text><text x="97" y="86" text-anchor="middle" font-size="10" fill="var(--ink-muted)">VM serves live requests</text></g>
      <g class="diag-node" data-node="s2"><rect x="202" y="28" width="174" height="100" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="289" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">2. Iterative Pre-Copy</text><text x="289" y="86" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Copy RAM + dirty pages</text></g>
      <g class="diag-node" data-node="s3"><rect x="398" y="28" width="168" height="100" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="482" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">3. Stop-and-Copy</text><text x="482" y="86" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Brief pause (~20 ms)</text></g>
      <g class="diag-node" data-node="s4"><rect x="588" y="28" width="158" height="100" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="667" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">4. Dest Resumes</text><text x="667" y="86" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Workload continues</text></g>
    </svg>`
  },
  {
    id: 'diag-docker-oci',
    unit: 'Unit 4',
    title: 'Docker & OCI Runtime Stack (docker run -d nginx)',
    caption: 'Click any layer from Docker CLI down to Linux Kernel Namespaces, cgroups, and OverlayFS.',
    nodes: {
      cli: { label: 'Docker CLI + Docker Hub', detail: 'User runs `docker run -d nginx`; CLI calls dockerd via REST API; missing images are pulled from Docker Hub.' },
      dockerd: { label: 'dockerd (Docker Daemon)', detail: 'High-level daemon managing REST API, images, networks, and volumes; talks to containerd over gRPC.' },
      containerd: { label: 'containerd (CNCF Runtime)', detail: 'High-level container runtime managing image unpacking, snapshots, and container lifecycle.' },
      shim: { label: 'containerd-shim + runc', detail: 'Shim enables daemonless containers (survive dockerd restarts); runc (OCI runtime) invokes Linux syscalls.' },
      kernel: { label: 'Linux Kernel (Namespaces + cgroups + OverlayFS)', detail: 'Namespaces isolate visibility, cgroups enforce CPU/RAM limits, OverlayFS layers LowerDir + UpperDir.' }
    },
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="cli"><rect x="20" y="20" width="210" height="52" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="125" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Docker CLI</text><text x="125" y="60" text-anchor="middle" font-size="10" fill="var(--ink-muted)">REST API →</text></g>
      <g class="diag-node" data-node="dockerd"><rect x="260" y="20" width="220" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="370" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">dockerd (Daemon)</text><text x="370" y="60" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Build · Pull · Network</text></g>
      <g class="diag-node" data-node="containerd"><rect x="510" y="20" width="230" height="52" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="625" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">containerd (gRPC)</text><text x="625" y="60" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Snapshots &amp; Lifecycle</text></g>
      <g class="diag-node" data-node="shim"><rect x="140" y="92" width="480" height="48" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="380" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">containerd-shim (Daemonless) → runc (OCI Runtime)</text><text x="380" y="130" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Keeps containers alive if dockerd restarts</text></g>
      <g class="diag-node" data-node="kernel"><rect x="40" y="156" width="680" height="48" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="380" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Linux Kernel: Namespaces (See) · cgroups (Spend) · OverlayFS (Store)</text><text x="380" y="194" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">PID · NET · MNT · UTS · IPC · USER · CGROUP | LowerDir + UpperDir</text></g>
    </svg>`
  },
  {
    id: 'diag-k8s-arch',
    unit: 'Unit 4',
    title: 'Kubernetes (K8s) Master–Worker Cluster Architecture',
    caption: 'Click any Control Plane or Worker Node component to inspect its exact role.',
    nodes: {
      api: { label: 'kube-apiserver', detail: 'Central REST API hub. All kubectl, scheduler, controller, and kubelet traffic goes through here. Only component talking to etcd.' },
      etcd: { label: 'etcd', detail: 'Distributed key-value database storing the entire cluster state and single source of truth.' },
      sched: { label: 'kube-scheduler', detail: 'Watches unscheduled Pods and assigns them to optimal Worker Nodes based on CPU/RAM & constraints.' },
      ctrl: { label: 'kube-controller-manager', detail: 'Runs reconciliation loops comparing desired state vs. actual state for self-healing.' },
      kubelet: { label: 'kubelet', detail: 'Node agent watching PodSpecs from apiserver and instructing containerd to run Pods.' },
      kproxy: { label: 'kube-proxy', detail: 'Maintains iptables/IPVS rules on each node for Service routing and load balancing.' },
      pods: { label: 'containerd + Pods', detail: 'containerd pulls images via CRI; Pods encapsulate 1+ containers sharing IP and storage.' }
    },
    svg: `<svg viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="350" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="189" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent)">CONTROL PLANE (Master Node)</text>
      <g class="diag-node" data-node="api"><rect x="30" y="52" width="150" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="105" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-ink)">kube-apiserver</text><text x="105" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink-secondary)">Central REST Hub</text></g>
      <g class="diag-node" data-node="etcd"><rect x="198" y="52" width="150" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="273" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">etcd</text><text x="273" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">Key-Value Truth</text></g>
      <g class="diag-node" data-node="sched"><rect x="30" y="132" width="150" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="105" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">kube-scheduler</text><text x="105" y="176" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">Placement Engine</text></g>
      <g class="diag-node" data-node="ctrl"><rect x="198" y="132" width="150" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="273" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">controller-manager</text><text x="273" y="175" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">Self-Healing Loops</text></g>

      <rect x="396" y="14" width="350" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="571" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">WORKER NODE (Runtime)</text>
      <g class="diag-node" data-node="kubelet"><rect x="412" y="52" width="150" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="487" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">kubelet</text><text x="487" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">Node Agent</text></g>
      <g class="diag-node" data-node="kproxy"><rect x="580" y="52" width="150" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="655" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">kube-proxy</text><text x="655" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">iptables / IPVS</text></g>
      <g class="diag-node" data-node="pods"><rect x="412" y="132" width="318" height="62" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="571" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--emerald)">containerd (CRI) → [ Pod 1 ] [ Pod 2 ]</text><text x="571" y="177" text-anchor="middle" font-size="9.5" fill="var(--ink-secondary)">Smallest deployable unit sharing IP &amp; Volumes</text></g>
    </svg>`
  },
  {
    id: 'diag-sdn-arch',
    unit: 'Unit 4',
    title: 'Software-Defined Networking (SDN) 3-Plane Architecture',
    caption: 'Click any plane or API boundary to inspect how SDN separates control from forwarding.',
    nodes: {
      app: { label: 'Application Plane (Northbound APIs)', detail: 'Traffic Engineering, Load Balancing, Security, QoS, Policy Management, Analytics. Sends intent via Northbound APIs.' },
      ctrl: { label: 'Control Plane (SDN Controller)', detail: '6 functions: Global View, Policy Enforcement, Flow Management, Path Computation, Topology Discovery, App Logic.' },
      data: { label: 'Data Plane (Southbound OpenFlow)', detail: 'Physical/virtual switches (SW1, SW3, SW4) forwarding packets at wire speed using flow tables pushed via OpenFlow.' }
    },
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="app"><rect x="40" y="16" width="680" height="52" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="380" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Application Plane: QoS · Load Balancing · Traffic Engineering · Security</text><text x="380" y="56" text-anchor="middle" font-size="10" fill="var(--accent)">↓ Northbound APIs (REST / Intent) ↓</text></g>
      <g class="diag-node" data-node="ctrl"><rect x="40" y="84" width="680" height="54" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="380" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Control Plane: Centralized SDN Controller (Global View · Path Computation · Flows)</text><text x="380" y="125" text-anchor="middle" font-size="10" fill="var(--amber)">↓ Southbound APIs (OpenFlow Protocol) ↓</text></g>
      <g class="diag-node" data-node="data"><rect x="40" y="154" width="680" height="50" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="380" y="177" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Data Plane: Programmable Switches (SW1 ↔ SW3 ↔ SW4) + Flow Tables</text><text x="380" y="193" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Fast packet forwarding based on Controller-installed flow rules</text></g>
    </svg>`
  },
  {
    id: 'diag-iam-flow',
    unit: 'Unit 5',
    title: 'Cloud IAM Request Flow: AuthN (401) → AuthZ (403)',
    caption: 'Click any decision stage to inspect how cloud APIs evaluate credentials and policies.',
    nodes: {
      req: { label: '1. API Request Arrives', detail: 'Caller sends request with credentials (OIDC JWT, X.509 cert, or MFA session).' },
      authn: { label: '2. Authentication (AuthN)', detail: 'Verifies identity signature. Failure returns HTTP 401 Unauthorized immediately.' },
      authz: { label: '3. Authorization (AuthZ) Policy Check', detail: 'Evaluates (Identity, Action, Resource, Context). Explicit Deny ALWAYS overrides Allow; no Allow = Implicit Deny (HTTP 403 Forbidden).' }
    },
    svg: `<svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="req"><rect x="18" y="28" width="185" height="96" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="110" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">1. Cloud API Request</text><text x="110" y="84" text-anchor="middle" font-size="10" fill="var(--ink-muted)">JWT / X.509 / MFA</text></g>
      <g class="diag-node" data-node="authn"><rect x="235" y="28" width="215" height="96" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="342" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">2. AuthN ("Who are you?")</text><text x="342" y="82" text-anchor="middle" font-size="10" fill="var(--crimson)">Invalid → HTTP 401</text><text x="342" y="99" text-anchor="middle" font-size="10" fill="var(--emerald)">Valid → Proceed to AuthZ</text></g>
      <g class="diag-node" data-node="authz"><rect x="482" y="28" width="260" height="96" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="612" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">3. AuthZ Policy Evaluation</text><text x="612" y="77" text-anchor="middle" font-size="10" fill="var(--crimson)">Explicit/Implicit Deny → HTTP 403</text><text x="612" y="96" text-anchor="middle" font-size="10" fill="var(--ink)">Explicit Allow (no Deny) → Execute</text></g>
    </svg>`
  },
  {
    id: 'diag-rpo-rto',
    unit: 'Unit 5',
    title: 'Disaster Recovery Timeline: RPO (Past Data) vs. RTO (Recovery Time)',
    caption: 'Click RPO, Disaster Event, or RTO to reinforce the exact directional difference.',
    nodes: {
      rpo: { label: 'RPO (Recovery Point Objective)', detail: 'Measured BACKWARDS from disaster to last backup: maximum acceptable data loss (e.g., 1 hour).' },
      event: { label: 'Disaster Event (t = 0)', detail: 'Outage, ransomware attack, hardware failure, or region loss occurs.' },
      rto: { label: 'RTO (Recovery Time Objective)', detail: 'Measured FORWARDS from disaster to service restoration: maximum acceptable downtime (e.g., 15 minutes).' }
    },
    svg: `<svg viewBox="0 0 760 145" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="78" x2="720" y2="78" stroke="var(--border-strong)" stroke-width="3"/>
      <g class="diag-node" data-node="rpo"><rect x="52" y="24" width="270" height="44" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="187" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber)">← RPO (Max Data Loss)</text><text x="187" y="60" text-anchor="middle" font-size="9.5" fill="var(--ink-secondary)">Last Backup to Disaster</text></g>
      <g class="diag-node" data-node="event"><circle cx="380" cy="78" r="16" fill="var(--crimson)"/><text x="380" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--crimson)">DISASTER</text></g>
      <g class="diag-node" data-node="rto"><rect x="438" y="24" width="270" height="44" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="573" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--emerald)">RTO (Max Downtime) →</text><text x="573" y="60" text-anchor="middle" font-size="9.5" fill="var(--ink-secondary)">Disaster to Service Restored</text></g>
    </svg>`
  },
  {
    id: 'diag-client-server',
    unit: 'Unit 3',
    title: 'Traditional Vertical Scaling vs. Cloud Horizontal Auto-Scaling',
    caption: 'Select either architecture to compare CapEx provisioning against elastic Scale-Out.',
    nodes: {
      trad: { label: 'Traditional Client-Server (Scale-Up)', detail: 'Single dedicated server upgraded vertically; manual hardware procurement (days/weeks), high upfront CapEx, idle capacity off-peak.' },
      cloud: { label: 'Cloud Architecture (Scale-Out)', detail: 'Load balancer distributes traffic across elastic VM pools; auto-scales out at 70% CPU and scales in when traffic drops (OpEx).' }
    },
    svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="trad"><rect x="16" y="18" width="340" height="148" rx="8" fill="var(--surface)" stroke="var(--amber)"/><text x="186" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Traditional: Vertical (Scale-Up)</text><rect x="96" y="62" width="180" height="58" rx="6" fill="var(--amber-soft)"/><text x="186" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">1 Giant Physical Server</text><text x="186" y="106" text-anchor="middle" font-size="9.5" fill="var(--ink-muted)">CapEx · Single-Tenant · Hardware Ceiling</text><text x="186" y="144" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">50 idle servers 364 days/year</text></g>
      <g class="diag-node" data-node="cloud"><rect x="394" y="18" width="350" height="148" rx="8" fill="var(--surface)" stroke="var(--emerald)"/><text x="569" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Cloud: Horizontal (Scale-Out)</text><rect x="424" y="58" width="290" height="28" rx="5" fill="var(--accent-soft)"/><text x="569" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink)">Load Balancer + Auto-Scaling Group</text><rect x="424" y="96" width="88" height="36" rx="5" fill="var(--emerald-soft)"/><text x="468" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--emerald)">VM 1</text><rect x="525" y="96" width="88" height="36" rx="5" fill="var(--emerald-soft)"/><text x="569" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--emerald)">VM 2</text><rect x="626" y="96" width="88" height="36" rx="5" fill="var(--emerald-soft)"/><text x="670" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--emerald)">+VM N</text><text x="569" y="150" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">OpEx · Spins up at 70% CPU</text></g>
    </svg>`
  },
  {
    id: 'diag-protocols-ws',
    unit: 'Unit 3',
    title: 'Cloud Communication Protocols & Web Services Stack',
    caption: 'Select any protocol family to inspect its transport, payload format, and ideal cloud workload.',
    nodes: {
      rest: { label: 'HTTP/HTTPS & REST', detail: 'Stateless Web APIs using GET/POST/PUT/DELETE with JSON payloads over TLS.' },
      grpc: { label: 'gRPC & WebSockets', detail: 'gRPC delivers ultra-fast microservice RPC; WebSockets provides full-duplex bidirectional TCP for live chat/tickers.' },
      mqtt: { label: 'MQTT (IoT Pub/Sub)', detail: 'Lightweight publish/subscribe protocol built for low-bandwidth, battery-constrained IoT sensors.' },
      soap: { label: 'SOAP + WSDL + UDDI', detail: 'Enterprise XML messaging with WS-Security; WSDL describes service methods in XML, UDDI acts as the discovery registry.' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="rest"><rect x="14" y="22" width="172" height="130" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="100" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">REST / HTTPS</text><text x="100" y="82" text-anchor="middle" font-size="10" fill="var(--ink)">Stateless Web APIs</text><text x="100" y="102" text-anchor="middle" font-size="10" fill="var(--ink-muted)">JSON + HTTP Verbs</text></g>
      <g class="diag-node" data-node="grpc"><rect x="200" y="22" width="172" height="130" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="286" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">gRPC &amp; WebSockets</text><text x="286" y="82" text-anchor="middle" font-size="10" fill="var(--ink)">Fast Microservices</text><text x="286" y="102" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Full-Duplex Real-Time</text></g>
      <g class="diag-node" data-node="mqtt"><rect x="386" y="22" width="172" height="130" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="472" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">MQTT</text><text x="472" y="82" text-anchor="middle" font-size="10" fill="var(--ink)">Lightweight Pub/Sub</text><text x="472" y="102" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Constrained IoT</text></g>
      <g class="diag-node" data-node="soap"><rect x="572" y="22" width="174" height="130" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="659" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">SOAP / WSDL / UDDI</text><text x="659" y="82" text-anchor="middle" font-size="10" fill="var(--ink)">XML + WS-Security</text><text x="659" y="102" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Describe &amp; Discover</text></g>
    </svg>`
  },
  {
    id: 'diag-case-studies-u3',
    unit: 'Unit 3',
    title: 'Real-World Cloud Architectures: Netflix (AWS) & Spotify (GCP)',
    caption: 'Select either case study pipeline to inspect its cloud services and resilience design.',
    nodes: {
      netflix: { label: 'Netflix on AWS', detail: 'EC2 runs thousands of microservices, S3 stores petabytes of video masters, and Chaos Monkey randomly kills EC2 instances to test self-healing.' },
      spotify: { label: 'Spotify on GCP', detail: 'Streams billions of music events into Google BigQuery & Dataflow for ML models powering Discover Weekly in seconds.' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="netflix"><rect x="16" y="20" width="354" height="135" rx="8" fill="var(--surface)" stroke="var(--accent)"/><text x="193" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-ink)">Netflix on AWS (200M+ Users)</text><text x="193" y="76" text-anchor="middle" font-size="10.5" fill="var(--ink)">EC2 Microservices + S3 Video Masters</text><text x="193" y="100" text-anchor="middle" font-size="10.5" fill="var(--ink-secondary)">Chaos Monkey: Random Instance Termination</text><text x="193" y="124" text-anchor="middle" font-size="10" fill="var(--emerald)">Self-Healing Active-Active Multi-Region</text></g>
      <g class="diag-node" data-node="spotify"><rect x="390" y="20" width="354" height="135" rx="8" fill="var(--surface)" stroke="var(--emerald)"/><text x="567" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--emerald)">Spotify on GCP (Analytics Pipeline)</text><text x="567" y="76" text-anchor="middle" font-size="10.5" fill="var(--ink)">Music Streams → Kafka / PubSub → BigQuery</text><text x="567" y="100" text-anchor="middle" font-size="10.5" fill="var(--ink-secondary)">ML Models → Discover Weekly Playlists</text><text x="567" y="124" text-anchor="middle" font-size="10" fill="var(--accent)">Query times cut from hours to seconds</text></g>
    </svg>`
  },
  {
    id: 'diag-mem-io-virt',
    unit: 'Unit 4',
    title: 'Memory Translation (EPT/NPT) & I/O Virtualization Paths',
    caption: 'Select Memory EPT, VirtIO, or SR-IOV to inspect address walks and VM-Exit overhead.',
    nodes: {
      mem: { label: 'Memory Virtualization (GVA → GPA → HPA)', detail: 'Hardware EPT/NPT avoids Shadow Page Table VM-Exits; worst-case uncached 4-level walk takes 4×4+4 = 20 memory references.' },
      virtio: { label: 'VirtIO Paravirtualized I/O', detail: 'Guest virtio-net/virtio-blk drivers batch asynchronous I/O requests into shared-memory Virtqueues, reducing VM-Exits.' },
      sriov: { label: 'SR-IOV + IOMMU (Direct Assignment)', detail: 'PCIe NIC exposes 1 PF + multiple VFs directly to VMs; IOMMU (VT-d / AMD-Vi) enforces hardware DMA memory isolation.' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="mem"><rect x="14" y="20" width="234" height="135" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="131" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Memory: EPT / NPT</text><text x="131" y="78" text-anchor="middle" font-size="10.5" fill="var(--ink)">GVA → GPA → HPA</text><text x="131" y="102" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Hardware MMU 2D Walk</text><text x="131" y="124" text-anchor="middle" font-size="10" fill="var(--amber)">Worst case: 20 mem refs</text></g>
      <g class="diag-node" data-node="virtio"><rect x="263" y="20" width="234" height="135" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="380" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">I/O: VirtIO</text><text x="380" y="78" text-anchor="middle" font-size="10.5" fill="var(--ink)">virtio-net / virtio-blk</text><text x="380" y="102" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Shared-Memory Virtqueue</text><text x="380" y="124" text-anchor="middle" font-size="10" fill="var(--emerald)">Async Batched I/O</text></g>
      <g class="diag-node" data-node="sriov"><rect x="512" y="20" width="234" height="135" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="629" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">I/O: SR-IOV + IOMMU</text><text x="629" y="78" text-anchor="middle" font-size="10.5" fill="var(--ink)">1 PF + Multiple VFs</text><text x="629" y="102" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Direct PCIe VM Access</text><text x="629" y="124" text-anchor="middle" font-size="10" fill="var(--accent)">VT-d / AMD-Vi DMA Safety</text></g>
    </svg>`
  },
  {
    id: 'diag-aws-nitro',
    unit: 'Unit 4',
    title: 'Amazon EC2 Evolution: Legacy Xen (Dom0) vs. AWS Nitro System',
    caption: 'Select Era 1 or Era 2 to compare the 15-30% Hypervisor Tax against Nitro PCIe ASICs.',
    nodes: {
      xen: { label: 'Era 1: Legacy Xen & Dom0 (2006)', detail: 'Privileged Dom0 VM ran on host CPU/RAM to emulate network & EBS storage, consuming 15-30% CPU/RAM and causing Noisy Neighbor latency.' },
      nitro: { label: 'Era 2: AWS Nitro System (2017+)', detail: 'Eliminated Dom0; offloaded VPC, EBS, Local NVMe, and Security Root of Trust onto dedicated PCIe ASICs, freeing ~100% of host CPU/RAM.' }
    },
    svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="xen"><rect x="16" y="18" width="352" height="148" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="192" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Era 1: Legacy Xen Hypervisor</text><rect x="36" y="58" width="312" height="36" rx="5" fill="var(--surface)"/><text x="192" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Customer VMs (~70-85% CPU/RAM)</text><rect x="36" y="104" width="312" height="44" rx="5" fill="var(--crimson-soft)"/><text x="192" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--crimson)">Dom0 Tax (15-30% CPU/RAM)</text><text x="192" y="140" text-anchor="middle" font-size="9.5" fill="var(--ink-secondary)">Software Net/EBS Emulation · Noisy Neighbor</text></g>
      <g class="diag-node" data-node="nitro"><rect x="392" y="18" width="352" height="148" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="568" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Era 2: Modern AWS Nitro System</text><rect x="412" y="58" width="312" height="36" rx="5" fill="var(--surface)"/><text x="568" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">EC2 / Bare Metal (~100% CPU/RAM)</text><rect x="412" y="104" width="312" height="44" rx="5" fill="var(--accent-soft)"/><text x="568" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink)">4 Dedicated Nitro PCIe ASICs</text><text x="568" y="140" text-anchor="middle" font-size="9.5" fill="var(--ink-secondary)">VPC Card · EBS Card · Local NVMe · Security Chip</text></g>
    </svg>`
  },
  {
    id: 'diag-storage-tiers',
    unit: 'Unit 5',
    title: 'Cloud Storage Tiering Continuum (Cost vs. Retrieval Latency)',
    caption: 'Select any storage tier to inspect minimum billable retention, latency, and use cases.',
    nodes: {
      hot: { label: 'Hot / Standard (0 Days)', detail: 'Millisecond latency, highest storage cost, minimal retrieval fees. For active DBs, web assets, and live analytics.' },
      warm: { label: 'Warm / Infrequent Access (30 Days)', detail: 'Millisecond latency, lower storage cost, moderate access fee, 30-day minimum retention. For backups & DR.' },
      cold: { label: 'Cold / Glacier (90 Days)', detail: 'Minutes-to-hours retrieval, low storage cost, 90-day minimum retention. For compliance audit trails.' },
      deep: { label: 'Deep Archive (180 Days)', detail: '12-48 hour retrieval, ultra-low storage cost, 180-day minimum retention. For regulatory archives & tape replacement.' }
    },
    svg: `<svg viewBox="0 0 760 165" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="hot"><rect x="14" y="22" width="172" height="120" rx="8" fill="var(--crimson-soft)" stroke="var(--crimson)"/><text x="100" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--crimson)">Hot / Standard</text><text x="100" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Latency: ms</text><text x="100" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Min: None (0d)</text></g>
      <g class="diag-node" data-node="warm"><rect x="200" y="22" width="172" height="120" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="286" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Warm / IA</text><text x="286" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Latency: ms</text><text x="286" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Min: 30 Days</text></g>
      <g class="diag-node" data-node="cold"><rect x="386" y="22" width="172" height="120" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="472" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Cold / Glacier</text><text x="472" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Latency: Min-Hrs</text><text x="472" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Min: 90 Days</text></g>
      <g class="diag-node" data-node="deep"><rect x="572" y="22" width="174" height="120" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="659" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Deep Archive</text><text x="659" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Latency: 12-48 Hrs</text><text x="659" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Min: 180 Days</text></g>
    </svg>`
  },
  {
    id: 'diag-dfs-hdfs-ceph',
    unit: 'Unit 5',
    title: 'Distributed File Systems: HDFS vs. CephFS Architecture',
    caption: 'Select HDFS or CephFS to compare centralized NameNode metadata against CRUSH + BlueStore.',
    nodes: {
      hdfs: { label: 'HDFS (Master-Worker WORM)', detail: 'Active/Standby NameNode holds metadata in RAM; DataNodes store 128MB blocks (3s heartbeat, 10m dead, 6h report) with 3x rack-aware pipeline.' },
      ceph: { label: 'CephFS (RADOS + CRUSH)', detail: 'Autonomous BlueStore OSDs write raw disks; Paxos MON quorum holds cluster maps; multi-active MDS serves POSIX metadata without sitting in data path.' }
    },
    svg: `<svg viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="hdfs"><rect x="16" y="18" width="352" height="144" rx="8" fill="var(--surface)" stroke="var(--amber)"/><text x="192" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">HDFS (Batch Big Data / WORM)</text><text x="192" y="74" text-anchor="middle" font-size="10.5" fill="var(--ink)">Active / Standby NameNode (RAM Metadata)</text><text x="192" y="98" text-anchor="middle" font-size="10.5" fill="var(--ink-secondary)">DataNodes: 128MB Blocks · 3s/10m/6h</text><text x="192" y="122" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Pipeline: Client → DN1 → DN2 → DN3</text></g>
      <g class="diag-node" data-node="ceph"><rect x="392" y="18" width="352" height="144" rx="8" fill="var(--surface)" stroke="var(--emerald)"/><text x="568" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">CephFS (POSIX + No SPOF)</text><text x="568" y="74" text-anchor="middle" font-size="10.5" fill="var(--ink)">BlueStore OSDs + Paxos MONs + Multi-MDS</text><text x="568" y="98" text-anchor="middle" font-size="10.5" fill="var(--ink-secondary)">CRUSH(ObjectID, ClusterMap) Placement</text><text x="568" y="122" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Supports Random Writes &amp; POSIX Mount</text></g>
    </svg>`
  },
  {
    id: 'diag-object-arch',
    unit: 'Unit 5',
    title: 'Cloud Object Storage: Amazon S3, OpenStack Swift & Ceph RGW',
    caption: 'Select any object storage architecture to inspect its request routing and consistency.',
    nodes: {
      s3: { label: 'Amazon S3', detail: 'Global bucket namespace, flat keys with / prefixes, Strong Read-After-Write Consistency, Multipart Upload (>100MB / >5GB), automated lifecycle.' },
      swift: { label: 'OpenStack Swift', detail: 'Proxy Server validates Keystone tokens and queries The Ring to route to Account (SQLite), Container (SQLite), and Object (XFS+xattr) servers.' },
      rgw: { label: 'Ceph RADOS Gateway (RGW)', detail: 'HTTP front door atop librados offering drop-in dual S3 + Swift API compatibility and Active-Active multi-site async replication.' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="s3"><rect x="14" y="20" width="234" height="135" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="131" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Amazon S3</text><text x="131" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">Strong Read-After-Write</text><text x="131" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Multipart (&gt;100MB / &gt;5GB)</text><text x="131" y="120" text-anchor="middle" font-size="10" fill="var(--ink-muted)">11 Nines Durability</text></g>
      <g class="diag-node" data-node="swift"><rect x="263" y="20" width="234" height="135" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="380" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">OpenStack Swift</text><text x="380" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">Proxy Server → The Ring</text><text x="380" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Account &amp; Container (SQLite)</text><text x="380" y="120" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Object (XFS + xattr)</text></g>
      <g class="diag-node" data-node="rgw"><rect x="512" y="20" width="234" height="135" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="629" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Ceph RGW</text><text x="629" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">Dual S3 + Swift API</text><text x="629" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Built on librados</text><text x="629" y="120" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Active-Active Zone Groups</text></g>
    </svg>`
  },
  {
    id: 'diag-crypto-nacl',
    unit: 'Unit 5',
    title: 'In-Transit Encryption Layers & VPC Isolation (NACL vs. Security Group)',
    caption: 'Select any security layer to inspect OSI level, statefulness, and rule evaluation.',
    nodes: {
      enc: { label: 'In-Transit Encryption (L2 / L3 / L4-7)', detail: 'MACsec (802.1AE) at L2 on Direct Connect fiber; IPSec VPN (ESP) at L3 site-to-site; TLS 1.2/1.3 at L4/L7 for HTTPS/APIs.' },
      nacl: { label: 'Network ACL (Subnet Boundary)', detail: 'Stateless firewall (return traffic must be explicitly allowed); supports explicit Allow & Deny rules evaluated numerically top-down.' },
      sg: { label: 'Security Group (Instance / ENI)', detail: 'Stateful firewall (return traffic auto-allowed); Allow rules only (rest implicitly denied), evaluated collectively.' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="enc"><rect x="14" y="20" width="234" height="135" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="131" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Encryption In-Transit</text><text x="131" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">TLS 1.2/1.3 (L4/L7)</text><text x="131" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">IPSec VPN (L3) · MACsec (L2)</text><text x="131" y="120" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Stops Eavesdropping &amp; MITM</text></g>
      <g class="diag-node" data-node="nacl"><rect x="263" y="20" width="234" height="135" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="380" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Network ACL (Subnet)</text><text x="380" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">Stateless Inspection</text><text x="380" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Explicit Allow + Deny Rules</text><text x="380" y="120" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Top-Down Numerical Order</text></g>
      <g class="diag-node" data-node="sg"><rect x="512" y="20" width="234" height="135" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="629" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Security Group (ENI)</text><text x="629" y="76" text-anchor="middle" font-size="10" fill="var(--ink)">Stateful (Auto Return)</text><text x="629" y="98" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Allow Rules Only</text><text x="629" y="120" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Evaluated Collectively</text></g>
    </svg>`
  },
  {
    id: 'diag-shared-resp',
    unit: 'Unit 5',
    title: 'Shared Responsibility Model & Privacy Preservation',
    caption: 'Select Customer, Provider, or Privacy Techniques to inspect compliance duties.',
    nodes: {
      cust: { label: 'Customer ("Security IN the Cloud")', detail: 'Owns data governance, IAM, GDPR/HIPAA compliance, plus OS/firewalls in IaaS or app code in PaaS.' },
      csp: { label: 'Provider ("Security OF the Cloud")', detail: 'Secures physical datacenters, hardware, hypervisors, host networking, and managed PaaS/SaaS platforms.' },
      priv: { label: 'Privacy Preservation (M-T-D)', detail: 'Data Masking (**** 1234), Tokenization (Vault-mapped tokens), and Differential Privacy (calibrated statistical noise).' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="cust"><rect x="14" y="20" width="234" height="135" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="131" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Customer Duty</text><text x="131" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Data · IAM · Encryption</text><text x="131" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">OS/FW (IaaS) · Code (PaaS)</text></g>
      <g class="diag-node" data-node="csp"><rect x="263" y="20" width="234" height="135" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="380" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Cloud Provider Duty</text><text x="380" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Physical DC · Hardware</text><text x="380" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Hypervisor · Host Network</text></g>
      <g class="diag-node" data-node="priv"><rect x="512" y="20" width="234" height="135" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="629" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Privacy Techniques</text><text x="629" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Masking · Tokenization</text><text x="629" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Differential Privacy (Noise)</text></g>
    </svg>`
  },
  {
    id: 'diag-finops-obs',
    unit: 'Unit 5',
    title: 'Observability Pillars & FinOps Purchasing Models',
    caption: 'Select Observability, Purchasing Models, or Cost Levers to inspect tools and savings.',
    nodes: {
      obs: { label: '3 Pillars of Observability', detail: 'Metrics (CloudWatch, Prometheus), Logs (OpenSearch, Loki), and Distributed Traces (AWS X-Ray, Jaeger, OpenTelemetry).' },
      buy: { label: 'Compute Purchasing Models', detail: 'On-Demand (flexible, highest rate), Reserved/Savings Plans (1-3 yr commit, up to 72% off), Spot Instances (up to 90% off, 2-min notice).' },
      opt: { label: 'FinOps Optimization Levers', detail: 'Rightsizing (c5.2xlarge→c5.large), S3 Lifecycle transitions, Zombie cleanup (unattached EBS/EIPs), and intra-region VPC Endpoints.' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="obs"><rect x="14" y="20" width="234" height="135" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="131" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Observability (M-L-T)</text><text x="131" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Metrics · Logs · Traces</text><text x="131" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">OpenTelemetry · Prometheus</text></g>
      <g class="diag-node" data-node="buy"><rect x="263" y="20" width="234" height="135" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="380" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Purchasing Models</text><text x="380" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">On-Demand · Reserved (72%)</text><text x="380" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Spot VMs (90%, 2-min notice)</text></g>
      <g class="diag-node" data-node="opt"><rect x="512" y="20" width="234" height="135" rx="8" fill="var(--amber-soft)" stroke="var(--amber)"/><text x="629" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">FinOps Cost Levers</text><text x="629" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Rightsizing · Lifecycle</text><text x="629" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Zombie Cleanup · VPC Endpoints</text></g>
    </svg>`
  },
  {
    id: 'diag-12factor',
    unit: 'Unit 5',
    title: 'Twelve-Factor App Groups & Cloud-Native Case Studies',
    caption: 'Select any group or case study to inspect cloud-native design principles.',
    nodes: {
      setup: { label: 'Factors 1-4 (Setup & Config)', detail: 'Codebase (1 repo), Dependencies (explicit), Config (env vars, never in code), Backing Services (attached swappable resources).' },
      run: { label: 'Factors 5-8 (Build & Stateless Run)', detail: 'Build/Release/Run separation, Stateless Processes, Port Binding, Horizontal Concurrency.' },
      ops: { label: 'Factors 9-12 & Netflix/Spotify', detail: 'Disposability, Dev/Prod Parity, Logs as stdout streams, Admin Processes. Netflix (Chaos Monkey/Kong, Open Connect) & Spotify (BigQuery, GKE).' }
    },
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <g class="diag-node" data-node="setup"><rect x="14" y="20" width="234" height="135" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/><text x="131" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">1-4: Setup &amp; Config</text><text x="131" y="78" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Codebase · Deps · Env Config</text><text x="131" y="100" text-anchor="middle" font-size="10" fill="var(--ink-muted)">Swappable Backing Services</text></g>
      <g class="diag-node" data-node="run"><rect x="263" y="20" width="234" height="135" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="380" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">5-8: Stateless Execution</text><text x="380" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Build/Release/Run · Stateless</text><text x="380" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Port Binding · Concurrency</text></g>
      <g class="diag-node" data-node="ops"><rect x="512" y="20" width="234" height="135" rx="8" fill="var(--emerald-soft)" stroke="var(--emerald)"/><text x="629" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">9-12 &amp; Case Studies</text><text x="629" y="78" text-anchor="middle" font-size="10" fill="var(--ink)">Disposability · Parity · Logs</text><text x="629" y="100" text-anchor="middle" font-size="10" fill="var(--ink-secondary)">Netflix (Chaos) · Spotify (GKE)</text></g>
    </svg>`
  }
];

window.CLOUD_DATA.flashcards = [
  { unit: 'Unit 3', q: 'What are the two primary segments of Cloud Computing Architecture?', a: '1. Front-End (Client devices + API Gateway/Router)\n2. Back-End (Security, Management, Hypervisor, Virtual Compute/Storage, Runtime).' },
  { unit: 'Unit 3', q: 'Which layer of the 4-layer Cloud Stack is PaaS?', a: 'Layer 3 (Platform): Developer environments, runtimes, databases, and middleware (between Layer 2 IaaS and Layer 4 SaaS).' },
  { unit: 'Unit 3', q: 'What is the difference between WSDL and UDDI?', a: 'WSDL (Web Services Description Language) describes service methods in XML; UDDI is the registry used to discover web services.' },
  { unit: 'Unit 3', q: 'In which service model does the user manage ONLY Data & Access Rights?', a: 'SaaS (Software as a Service) - provider manages everything from hardware up to application code.' },
  { unit: 'Unit 3', q: 'How does Hybrid Cloud differ from Multi-Cloud?', a: 'Hybrid Cloud connects Private + Public clouds; Multi-Cloud uses 2+ distinct Public cloud providers (e.g., AWS + GCP).' },
  { unit: 'Unit 3', q: 'What is "Cold Start" in Serverless / FaaS?', a: 'The initialization latency when a serverless provider spins up a new execution container before running a function.' },
  { unit: 'Unit 4', q: 'State the Popek–Goldberg Strict Virtualizability condition (1974).', a: 'Sensitive Instructions ⊆ Privileged Instructions (every sensitive instruction must trap when executed outside privileged mode).' },
  { unit: 'Unit 4', q: 'Why did early x86 violate Popek–Goldberg?', a: 'Instructions like SGDT were sensitive (revealed CPU state) but unprivileged, so they did NOT trap in Ring 1.' },
  { unit: 'Unit 4', q: 'How many memory references does a 4-level EPT walk take in the worst case?', a: '4 × 4 + 4 = 20 memory references (mitigated in practice by TLB & page-walk caches).' },
  { unit: 'Unit 4', q: 'What hardware component makes SR-IOV DMA safe between VMs?', a: 'The IOMMU (Intel VT-d / AMD-Vi), which maps and isolates DMA memory accesses per Virtual Function (VF).' },
  { unit: 'Unit 4', q: 'Why is AMI different from RAW, QCOW2, VMDK, and VHDX?', a: 'AMI (Amazon Machine Image) is a complete EC2 launch package/template, not simply a virtual disk file format.' },
  { unit: 'Unit 4', q: 'How many usable VLAN IDs exist in IEEE 802.1Q vs. VNIs in VXLAN?', a: 'IEEE 802.1Q (12-bit): 4,094 usable VLANs (0 and 4095 reserved).\nVXLAN (24-bit): 2²⁴ = 16,777,216 VNIs.' },
  { unit: 'Unit 4', q: 'In Linux Containers, distinguish Namespaces, cgroups, and OverlayFS.', a: 'Namespaces = visibility isolation (what you see); cgroups = resource limits (cpu.cfs_quota_us, memory.max); OverlayFS = CoW layered filesystem (LowerDir RO + UpperDir RW).' },
  { unit: 'Unit 4', q: 'Why does Docker use containerd-shim?', a: 'To enable daemonless containers, the shim acts as parent process so running containers survive if dockerd crashes or restarts.' },
  { unit: 'Unit 4', q: 'Which Kubernetes component is the ONLY one that talks directly to etcd?', a: 'kube-apiserver (the central REST hub of the Control Plane).' },
  { unit: 'Unit 4', q: 'What is the "Hypervisor Tax" in Legacy Xen EC2 vs. AWS Nitro?', a: 'Legacy Xen Dom0 consumed 15–30% of host CPU/RAM; AWS Nitro offloaded I/O & security to dedicated PCIe ASICs, freeing nearly 100% of host resources.' },
  { unit: 'Unit 5', q: 'Distinguish Storage Durability from Availability.', a: 'Durability = probability data is not lost/corrupted (11 nines: 99.999999999%); Availability = uptime % endpoint responds (e.g., 99.9%).' },
  { unit: 'Unit 5', q: 'Give the minimum billable retention for Warm, Cold/Glacier, and Deep Archive.', a: 'Warm/IA = 30 days | Cold/Glacier = 90 days | Deep Archive = 180 days.' },
  { unit: 'Unit 5', q: 'Which storage paradigm is immutable (no in-place byte edits)?', a: 'Object Storage (e.g., Amazon S3) - requires full object overwrite.' },
  { unit: 'Unit 5', q: 'Recall the HDFS DataNode timers: Heartbeat, Dead Timeout, Block Report.', a: '3 seconds heartbeat | 10 minutes dead timeout | 6 hours full block report (128 MB blocks, Replication Factor 3).' },
  { unit: 'Unit 5', q: 'What does Ceph BlueStore do?', a: 'Allows Ceph OSDs to write directly to raw disk blocks, bypassing ext4/xfs to eliminate double-journaling overhead.' },
  { unit: 'Unit 5', q: 'What HTTP status codes correspond to AuthN failure vs. AuthZ failure?', a: 'AuthN failure = HTTP 401 Unauthorized | AuthZ failure = HTTP 403 Forbidden.' },
  { unit: 'Unit 5', q: 'Compare Security Groups vs. Network ACLs.', a: 'Security Groups: Stateful, Allow-only, instance/ENI level.\nNetwork ACLs: Stateless, Allow + Deny, subnet level, top-down numerical evaluation.' },
  { unit: 'Unit 5', q: 'Compare TLS, IPSec VPN, and MACsec by OSI Layer.', a: 'TLS 1.2/1.3 = L4/L7 (Apps/APIs) | IPSec VPN = L3 (Site-to-site IP tunnel) | MACsec 802.1AE = L2 (Dedicated physical fiber).' },
  { unit: 'Unit 5', q: 'Distinguish RPO from RTO.', a: 'RPO = max acceptable data loss (backwards in time); RTO = max acceptable downtime (forwards until restored).' },
  { unit: 'Unit 5', q: 'What are the 3 Pillars of Observability?', a: 'Metrics (CloudWatch/Prometheus), Logs (Loki/OpenSearch), Distributed Traces (X-Ray/Jaeger/OpenTelemetry).' },
  { unit: 'Unit 5', q: 'What discounts do Reserved Instances vs. Spot Instances offer?', a: 'Reserved/Savings Plans = up to 72% (1–3 yr commit); Spot Instances = up to 90% (2-minute termination notice).' }
];

window.CLOUD_DATA.cheatSheets = [
  {
    id: 'u3',
    unit: 'Unit 3',
    subtitle: 'Cloud Architecture, Service Models & Deployment Models',
    formulas: [
      { k: '4-Layer Stack (PIPS)', v: 'L1 Physical → L2 IaaS → L3 PaaS → L4 SaaS' },
      { k: 'Serverless Cost', v: 'Cost ≈ Executions × Duration × Resource Allocation' },
      { k: 'User Data Rule', v: 'Data & Access = ALWAYS User-managed (even in SaaS/FaaS)' },
      { k: 'Auto-Scale Trigger', v: 'Black Friday: Spin up EC2 at 70% CPU → Scale down off-peak' }
    ],
    acronyms: [
      { term: 'REST', def: 'Stateless Web APIs using HTTP verbs + JSON' },
      { term: 'gRPC', def: 'High-speed microservice RPC communication' },
      { term: 'MQTT', def: 'Lightweight pub/sub messaging for constrained IoT' },
      { term: 'WebSockets', def: 'Full-duplex bidirectional TCP for real-time apps' },
      { term: 'SOAP / WSDL / UDDI', def: 'XML enterprise messaging / Describes service / Discovery registry' },
      { term: 'XaaS', def: 'DBaaS (RDS), DaaS (WorkSpaces), SECaaS (Cloudflare), AIaaS (Vertex AI)' }
    ],
    flows: [
      '<strong>Request Path:</strong> Client UI → API Gateway (Routing, TLS, Auth) → Security (IAM) → Management / Hypervisor → Runtime / Virtual Compute &amp; Storage',
      '<strong>Service Control Ladder:</strong> On-Prem (All 7) → IaaS (OS–App) → PaaS (App+Data) → FaaS (Function+Data, Scale-to-Zero) → SaaS (Data &amp; Access only)',
      '<strong>Deployment Choice:</strong> Public (multi-tenant) · Private (single-tenant) · Hybrid (cloud bursting) · Community (GovCloud/HIPAA) · Multi-Cloud (2+ public CSPs)'
    ],
    traps: [
      'Serverless ≠ "No servers" - servers exist, they are just provider-managed with Cold Start latency.',
      'Hybrid Cloud (Private + Public) is NOT Multi-Cloud (2+ Public CSPs like AWS + GCP).',
      'WSDL describes a SOAP service; UDDI discovers it. REST is an architectural style, not a protocol.'
    ]
  },
  {
    id: 'u4',
    unit: 'Unit 4',
    subtitle: 'Virtualization & Cloud-Native Technologies',
    formulas: [
      { k: 'Popek-Goldberg (1974)', v: 'Sensitive Instructions ⊆ Privileged Instructions' },
      { k: '4-Level EPT Walk', v: '4 × 4 + 4 = 20 memory references (worst-case uncached)' },
      { k: 'VLAN vs. VXLAN', v: '802.1Q = 12-bit (4,094 usable) | VXLAN = 24-bit (16,777,216 VNIs)' },
      { k: 'Utilization & Tax', v: 'Bare-metal 5-15% → VM 70-85% | Legacy Xen Dom0 Tax = 15-30%' }
    ],
    acronyms: [
      { term: 'SGDT Bug', def: 'Early x86 sensitive-but-unprivileged instruction (no Ring 1 trap)' },
      { term: 'VT-x / AMD-V', def: 'VMX Root (Hypervisor) & Non-Root (Guest) with VM-Exit / VM-Entry' },
      { term: 'VirtIO / SR-IOV', def: 'Shared-memory Virtqueues vs. Direct PCIe PF/VF + IOMMU (VT-d/AMD-Vi)' },
      { term: 'Disk Formats', def: 'RAW (fast/full), QCOW2 (CoW/snapshots), VMDK (VMware), VHDX (64TB), AMI (EC2 template)' },
      { term: 'Namespaces (7)', def: 'PID, NET, MNT, IPC, UTS, USER, CGROUP (visibility isolation)' },
      { term: 'cgroups & OverlayFS', def: 'cfs_quota_us & memory.max (limits) | LowerDir RO + UpperDir RW' }
    ],
    flows: [
      '<strong>Live VM Migration:</strong> Source Active → Iterative Pre-copy (Dirty-page tracking) → Stop-and-Copy (~20 ms pause) → Resume on Destination',
      '<strong>Docker Run Stack:</strong> <code>docker run</code> → Docker CLI (REST) → <code>dockerd</code> (gRPC) → <code>containerd</code> → <code>containerd-shim</code> (daemonless) → <code>runc</code> → Linux Kernel',
      '<strong>Kubernetes Apply:</strong> <code>kubectl apply</code> → <code>kube-apiserver</code> → <code>etcd</code> → <code>kube-controller-manager</code> → <code>kube-scheduler</code> → <code>kubelet</code>/<code>containerd</code> → <code>kube-proxy</code>',
      '<strong>SDN &amp; SDS:</strong> App Plane → Northbound API → SDN Controller (6 functions) → Southbound OpenFlow → Data Plane | <code>CRUSH(ObjectID, ClusterMap)</code>'
    ],
    traps: [
      'IEEE 802.1Q gives 4,094 usable VLANs (NOT 4,096 — IDs 0 and 4095 are reserved).',
      'AMI is an EC2 launch package/template, not simply a raw virtual disk format.',
      'ONLY kube-apiserver talks directly to etcd; Pod (not container) is the smallest K8s deployable unit.'
    ]
  },
  {
    id: 'u5',
    unit: 'Unit 5',
    subtitle: 'Cloud Storage, Security & Cloud Applications',
    formulas: [
      { k: 'Cloud Storage Bill', v: 'Capacity Cost + API Transaction Cost + Network Egress Cost' },
      { k: 'Durability vs. Uptime', v: 'Durability = 11 nines (99.999999999%) | 99.9% Uptime = ≤43.8 min/mo' },
      { k: 'Storage Tier Retention', v: 'Hot (0d) · Warm/IA (30d) · Cold/Glacier (90d) · Deep Archive (180d)' },
      { k: 'HDFS Timers & Discounts', v: '3s heartbeat / 10m dead / 6h report · 128MB · 3× | RI 72% · Spot 90% (2-min)' }
    ],
    acronyms: [
      { term: 'Block / File / Object', def: 'EBS (iSCSI, mutable) · EFS (NFS/SMB, POSIX) · S3 (REST, immutable)' },
      { term: 'S3 Multipart', def: 'Recommended >100 MB, Mandatory >5 GB (5 MB–5 GB parallel parts)' },
      { term: 'HDFS vs. CephFS', def: 'WORM + Active/Standby NameNode vs. BlueStore OSDs + Paxos MONs + Multi-MDS' },
      { term: 'AuthN vs. AuthZ', def: 'Who are you? (HTTP 401) → What can you do? (HTTP 403); Explicit Deny > Allow' },
      { term: 'SG vs. NACL', def: 'SG = Stateful, Allow-only, Instance | NACL = Stateless, Allow/Deny, Subnet' },
      { term: 'RPO vs. RTO', def: 'RPO = Max Data Loss (Past) | RTO = Max Downtime (Future Recovery)' }
    ],
    flows: [
      '<strong>IAM Evaluation:</strong> Request (JWT/X.509/MFA) → AuthN Fails? 401 → Explicit Deny? 403 → Explicit Allow? Execute → Else Implicit Deny (403)',
      '<strong>Encryption Layers:</strong> MACsec 802.1AE (L2 Direct Connect) · IPSec ESP (L3 Site-to-Site VPN) · TLS 1.2/1.3 (L4/L7 HTTPS &amp; APIs)',
      '<strong>DR Cost Ladder:</strong> Backup &amp; Restore ($) → Pilot Light ($$) → Warm Standby ($$$) → Active-Active Multi-Region ($$$$)',
      '<strong>12-Factor &amp; Cases:</strong> Setup (1-4: Env Config) → Run (5-8: Stateless) → Ops (9-12: Logs stdout) | Netflix (Chaos Monkey/Kong) · Spotify (BigQuery/GKE)'
    ],
    traps: [
      'Object Storage (S3) is immutable — you cannot edit 10 bytes in place without overwriting the full object.',
      'Security Groups ONLY support Allow rules; use Network ACLs to explicitly Deny a malicious IP.',
      'Amazon S3 switched from eventual consistency to Strong Read-After-Write Consistency in late 2020.'
    ]
  }
];

window.CLOUD_DATA.mockTest = [
  { unit: 'Unit 3', q: 'Which Back-End subsystem handles dynamic scaling, resource provisioning, and usage billing?', options: ['API Gateway', 'Management System', 'Hypervisor Layer', 'WSDL Registry'], correct: 1, exp: 'Unit 3 Slide 7: The Back-End Management System handles provisioning, dynamic scaling, monitoring, and billing.' },
  { unit: 'Unit 3', q: 'Which protocol is a lightweight publish/subscribe messaging standard tailored for constrained IoT devices?', options: ['SOAP', 'gRPC', 'MQTT', 'WebSockets'], correct: 2, exp: 'Unit 3 Slide 14: MQTT (Message Queuing Telemetry Transport) has low overhead for IoT devices.' },
  { unit: 'Unit 3', q: 'In the Responsibility Matrix, which layer remains managed by the User even in SaaS and FaaS?', options: ['Runtime', 'Middleware', 'Operating System', 'Data & Access'], correct: 3, exp: 'Unit 3 Slide 24: Data & Access is managed by the User across On-Premises, IaaS, PaaS, SaaS, and FaaS.' },
  { unit: 'Unit 3', q: 'Which is a key challenge of Multi-Cloud adoption?', options: ['Inability to use Kubernetes', 'Egress data transfer fees between different cloud providers', 'Single-tenant hardware lock-in', 'Lack of HTTP/HTTPS support'], correct: 1, exp: 'Unit 3 Slide 32: Cross-provider egress fees, management complexity, and skill gaps are key multi-cloud challenges.' },
  { unit: 'Unit 3', q: 'What does "Scale-to-Zero" mean in Serverless/FaaS?', options: ['Deleting user databases when idle', 'Running zero active function instances and incurring zero compute cost when idle', 'Capping RAM at 0 MB', 'Disabling auto-scaling'], correct: 1, exp: 'Lecture 9 Slide 14: Scale-to-zero means no active instances run when there is no workload.' },
  { unit: 'Unit 4', q: 'Which instruction is an example of an early x86 "sensitive but unprivileged" instruction?', options: ['ADD', 'SGDT', 'JMP', 'MOV'], correct: 1, exp: 'Unit 4 Slide 12: SGDT (Store Global Descriptor Table Register) revealed CPU state without trapping in Ring 1.' },
  { unit: 'Unit 4', q: 'In Paravirtualization, what replaces sensitive instructions in the modified Guest OS?', options: ['Binary Rewrites', 'Hypercalls', 'Shadow Page Tables', 'Virtqueues'], correct: 1, exp: 'Unit 4 Slide 16: Paravirtualization replaces sensitive instructions with explicit Hypercalls to the hypervisor.' },
  { unit: 'Unit 4', q: 'What is the worst-case number of memory references for a 4-level page table under Intel EPT/AMD NPT?', options: ['4', '8', '16', '20'], correct: 3, exp: 'Unit 4 Slide 21: 4 × 4 + 4 = 20 memory references when uncached.' },
  { unit: 'Unit 4', q: 'Which virtual disk format supports up to ~64 TB and power-failure resilience for Microsoft Hyper-V?', options: ['RAW', 'QCOW2', 'VMDK', 'VHDX'], correct: 3, exp: 'Unit 4 Slide 46: VHDX (Virtual Hard Disk v2) is Microsoft Hyper-V\'s format supporting up to ~64 TB.' },
  { unit: 'Unit 4', q: 'In Live VM Migration, what happens during the Stop-and-Copy phase?', options: ['All 8 GB of RAM are copied for the first time', 'The source VM pauses briefly while remaining dirty pages and CPU registers are transferred', 'The destination VM is deleted', 'Storage is formatted as RAW'], correct: 1, exp: 'Unit 4 Slide 53: Stop-and-Copy briefly pauses the VM (~20ms) to transfer final dirty pages and CPU state.' },
  { unit: 'Unit 4', q: 'Which Linux kernel feature limits container CPU quota (cpu.cfs_quota_us) and memory (memory.max)?', options: ['Linux Namespaces', 'Control Groups (cgroups)', 'OverlayFS', 'OpenFlow'], correct: 1, exp: 'Unit 4 Slide 73: cgroups enforce resource limits such as CPU throttling and memory.max.' },
  { unit: 'Unit 4', q: 'In Kubernetes, which Worker Node component maintains iptables/IPVS rules for Service networking?', options: ['kubelet', 'kube-proxy', 'kube-scheduler', 'etcd'], correct: 1, exp: 'Unit 4 Slide 104: kube-proxy maintains node network rules for Service traffic forwarding.' },
  { unit: 'Unit 4', q: 'Which protocol is used on the Southbound interface between an SDN Controller and Data Plane switches?', options: ['Northbound REST', 'OpenFlow', 'BGP', 'MQTT'], correct: 1, exp: 'Unit 4 Slide 119: OpenFlow is the standard Southbound protocol used by SDN controllers to program switch flow tables.' },
  { unit: 'Unit 4', q: 'In AWS Nitro, what happened to Legacy Xen\'s Dom0 management VM?', options: ['It was doubled in size', 'It was completely eliminated by offloading I/O and security to dedicated Nitro PCIe ASICs', 'It moved to Ring 3', 'It became OpenStack Swift'], correct: 1, exp: 'Unit 4 Slides 136–137: AWS Nitro eliminated Dom0 and offloaded VPC, EBS, and security to Nitro Cards.' },
  { unit: 'Unit 5', q: 'Which formula accurately represents a Total Cloud Storage Bill?', options: ['Capacity Cost + Hypervisor Tax', 'Capacity Cost + API Transaction Cost + Network Egress Cost', 'IOPS × Latency', 'RPO + RTO'], correct: 1, exp: 'Unit 5 Slide 5: Total Cloud Storage Bill = Capacity Cost + API Transaction Cost + Network Egress Cost.' },
  { unit: 'Unit 5', q: 'Which storage paradigm is best for relational databases requiring low-latency random in-place writes?', options: ['Object Storage', 'Block Storage', 'Deep Archive', 'OpenStack Swift'], correct: 1, exp: 'Unit 5 Slides 10–11: Block Storage (e.g., AWS EBS) supports sub-ms/low-ms random in-place reads/writes.' },
  { unit: 'Unit 5', q: 'In HDFS, how often do DataNodes send heartbeats, and after how long is a silent DataNode marked Dead?', options: ['Every 1s; dead after 30s', 'Every 3s; dead after 10 minutes', 'Every 6 hours; dead after 24 hours', 'Every 30s; dead after 1 hour'], correct: 1, exp: 'Unit 5 Slide 25: Heartbeat every 3 seconds; marked Dead after 10 minutes; full block report every 6 hours.' },
  { unit: 'Unit 5', q: 'What enables Ceph RGW to act as a drop-in replacement for both Amazon S3 and OpenStack Swift?', options: ['HDFS NameNode', 'Dual API compatibility built atop librados', 'Windows SMB', 'Shadow Page Tables'], correct: 1, exp: 'Unit 5 Slides 47–48: Ceph RGW translates both S3 and Swift REST APIs into native librados calls.' },
  { unit: 'Unit 5', q: 'Which HTTP status code is returned when IAM Authentication (AuthN) fails?', options: ['HTTP 200 OK', 'HTTP 401 Unauthorized', 'HTTP 403 Forbidden', 'HTTP 500 Internal Error'], correct: 1, exp: 'Unit 5 Slide 60: Invalid credentials fail AuthN with HTTP 401 Unauthorized; valid identity failing AuthZ gets HTTP 403 Forbidden.' },
  { unit: 'Unit 5', q: 'Which encryption technology operates at OSI Layer 2 on dedicated fiber links like AWS Direct Connect?', options: ['TLS 1.3', 'IPSec VPN', 'MACsec (IEEE 802.1AE)', 'WSDL'], correct: 2, exp: 'Unit 5 Slide 66: MACsec (802.1AE) encrypts Ethernet frames at Layer 2 with line-rate hardware encryption.' },
  { unit: 'Unit 5', q: 'Which privacy technique adds mathematically calibrated noise so individual records cannot be reverse-engineered?', options: ['Data Masking', 'Tokenization', 'Differential Privacy', 'VLAN Tagging'], correct: 2, exp: 'Unit 5 Slide 72: Differential Privacy adds calibrated statistical noise while preserving aggregate query accuracy.' },
  { unit: 'Unit 5', q: 'Which DR strategy keeps only the core database continuously replicated to a secondary region?', options: ['Backup & Restore', 'Pilot Light', 'Warm Standby', 'Active-Active Multi-Region'], correct: 1, exp: 'Unit 5 Slide 76: Pilot Light continuously replicates the database while compute is spun up during failover.' },
  { unit: 'Unit 5', q: 'Which compute purchasing model offers up to 90% discount with a 2-minute termination notice?', options: ['On-Demand', 'Reserved Instances', 'Spot Instances / Preemptible VMs', 'Dedicated Hosts'], correct: 2, exp: 'Unit 5 Slide 81: Spot Instances offer up to 90% off with a 2-minute reclaim notice.' },
  { unit: 'Unit 5', q: 'Which Netflix Simian Army tool simulates the failure of an entire AWS Region?', options: ['Chaos Monkey', 'Chaos Kong', 'BigQuery', 'Open Connect'], correct: 1, exp: 'Unit 5 Slide 89: Chaos Monkey kills individual EC2 instances; Chaos Kong simulates an entire AWS region failure.' },
  { unit: 'Unit 5', q: 'In the Twelve-Factor App, where should application configuration (like DB credentials) be stored?', options: ['Hardcoded in source files', 'In environment variables (Factor 3: Config)', 'Inside OverlayFS LowerDir', 'In WSDL files'], correct: 1, exp: 'Unit 5 Slide 85: Factor 3 (Config) mandates storing configuration in the environment, never in code.' }
];

window.CLOUD_DATA.coverageChecklist = [
  { unit: 'Unit 3', syllabus: 'Cloud Computing Architecture (Front-End, Back-End, Subcomponents)', sectionId: 'u3-arch', source: 'Unit 3.pdf (Slides 3–7)' },
  { unit: 'Unit 3', syllabus: 'The 4-Layer Cloud Computing Stack', sectionId: 'u3-arch', source: 'Unit 3.pdf (Slide 8)' },
  { unit: 'Unit 3', syllabus: 'Traditional Client–Server vs. Cloud Architecture + Black Friday Example', sectionId: 'u3-client-server', source: 'Unit 3.pdf (Slides 9–11)' },
  { unit: 'Unit 3', syllabus: 'Role of Networks, Communication Protocols & Web Services (SOAP/REST/WSDL/UDDI)', sectionId: 'u3-networks-protocols', source: 'Unit 3.pdf (Slides 12–17)' },
  { unit: 'Unit 3', syllabus: 'Cloud Service Models (IaaS, PaaS, SaaS, FaaS/Serverless, XaaS & Responsibility Matrix)', sectionId: 'u3-service-models', source: 'Unit 3.pdf (Slides 18–24) + Lecture 9' },
  { unit: 'Unit 3', syllabus: 'Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-Cloud)', sectionId: 'u3-deployment-models', source: 'Unit 3.pdf (Slides 25–33)' },
  { unit: 'Unit 3', syllabus: 'Popular Cloud Platforms & Case Studies (Netflix, Spotify, Hands-On)', sectionId: 'u3-platforms-cases', source: 'Unit 3.pdf (Slides 34–46)' },
  { unit: 'Unit 4', syllabus: 'Module 1: Popek–Goldberg (1974), Ring Deprivileging, Binary Translation, Paravirtualization, VT-x/AMD-V', sectionId: 'u4-m1-cpu-virt', source: 'Unit 4.pdf (Slides 3–18)' },
  { unit: 'Unit 4', syllabus: 'Module 1: Memory Virtualization (Shadow Page Tables vs EPT/NPT) & I/O (Emulation, VirtIO, SR-IOV)', sectionId: 'u4-m1-mem-io', source: 'Unit 4.pdf (Slides 19–30)' },
  { unit: 'Unit 4', syllabus: 'Module 2: Hypervisors (Type 1/2, KVM), Machine Images & Disk Formats (RAW, QCOW2, VMDK, VHDX, AMI)', sectionId: 'u4-m2-hypervisors', source: 'Unit 4.pdf (Slides 31–48)' },
  { unit: 'Unit 4', syllabus: 'Module 3: Server Virtualization, Live VM Migration, 3-Layer SDS, vSwitch, VLAN 802.1Q & VXLAN', sectionId: 'u4-m3-resource-virt', source: 'Unit 4.pdf (Slides 49–65)' },
  { unit: 'Unit 4', syllabus: 'Module 4: Containers vs VMs, Namespaces, cgroups, OverlayFS, Docker & OCI Stack', sectionId: 'u4-m4-containers', source: 'Unit 4.pdf (Slides 66–83)' },
  { unit: 'Unit 4', syllabus: 'Module 5: Container Orchestration & Kubernetes (Control Plane, Worker Nodes, kubectl Workflow)', sectionId: 'u4-m5-kubernetes', source: 'Unit 4.pdf (Slides 84–107)' },
  { unit: 'Unit 4', syllabus: 'Module 6: SDN (3 Planes, Northbound/Southbound, OpenFlow) & SDS (Scale-Out, Ceph CRUSH)', sectionId: 'u4-m6-sdn-sds', source: 'Unit 4.pdf (Slides 108–129)' },
  { unit: 'Unit 4', syllabus: 'Module 7: Case Study - Amazon EC2 Evolution (Legacy Xen Dom0 Tax vs AWS Nitro System)', sectionId: 'u4-m7-aws-nitro', source: 'Unit 4.pdf (Slides 130–138)' },
  { unit: 'Unit 5', syllabus: 'Module 1: Cloud Storage Concepts, STaaS, SLAs & Storage Tiering Architecture', sectionId: 'u5-m1-staas-sla', source: 'Unit 5.pdf (Slides 2–8) + Lecture 5' },
  { unit: 'Unit 5', syllabus: 'Module 2: Storage Paradigms (Block, File, Object Storage + Comparative Matrix)', sectionId: 'u5-m2-paradigms', source: 'Unit 5.pdf (Slides 9–17)' },
  { unit: 'Unit 5', syllabus: 'Module 3: Distributed File Systems (HDFS & CephFS)', sectionId: 'u5-m3-dfs', source: 'Unit 5.pdf (Slides 18–36)' },
  { unit: 'Unit 5', syllabus: 'Module 4: Cloud Object Storage Architectures (Amazon S3, OpenStack Swift, Ceph RGW)', sectionId: 'u5-m4-object-storage', source: 'Unit 5.pdf (Slides 37–50)' },
  { unit: 'Unit 5', syllabus: 'Module 5: Identity & Access Management (AuthN, AuthZ, RBAC/ABAC, Implicit/Explicit Deny)', sectionId: 'u5-m5-iam', source: 'Unit 5.pdf (Slides 51–60) + Lecture 6' },
  { unit: 'Unit 5', syllabus: 'Module 6: Encryption In-Transit (TLS, IPSec, MACsec) & Network Isolation (SG vs NACL)', sectionId: 'u5-m6-crypto-network', source: 'Unit 5.pdf (Slides 61–68) + Lecture 6' },
  { unit: 'Unit 5', syllabus: 'Module 7: Shared Responsibility Model, GDPR/HIPAA/Sovereignty & Privacy Preservation', sectionId: 'u5-m7-governance', source: 'Unit 5.pdf (Slides 69–72)' },
  { unit: 'Unit 5', syllabus: 'Module 8: Backup & Disaster Recovery (RPO, RTO & DR Strategies Spectrum)', sectionId: 'u5-m8-dr', source: 'Unit 5.pdf (Slides 73–76)' },
  { unit: 'Unit 5', syllabus: 'Module 9: Observability (Metrics/Logs/Traces), Auto-Scaling & FinOps Cost Optimization', sectionId: 'u5-m9-finops', source: 'Unit 5.pdf (Slides 77–82)' },
  { unit: 'Unit 5', syllabus: 'Module 10: Twelve-Factor App Methodology, Paradigms & Netflix/Spotify Case Studies', sectionId: 'u5-m10-cloud-native', source: 'Unit 5.pdf (Slides 83–91)' }
];
