/* Unit 4: Virtualization and Cloud-Native Technologies (Modules 1–7) */
window.CLOUD_DATA = window.CLOUD_DATA || {};

window.CLOUD_DATA.unit4 = {
  id: 'unit4',
  number: 'Unit 4',
  title: 'Virtualization & Cloud-Native Technologies',
  source: 'Unit 4.pdf (140 slides, Modules 1–7)',
  overview:
    'Unit 4 dives inside the engine room of modern cloud computing: formal Popek–Goldberg virtualization theory, CPU/Memory/I/O virtualization (Ring deprivileging, VT-x/AMD-V, EPT/NPT, VirtIO, SR-IOV + IOMMU), Hypervisors (Type 1/2, KVM) and disk formats (RAW, QCOW2, VMDK, VHDX, AMI), Live VM Migration, Containers (Namespaces, cgroups, OverlayFS, Docker/OCI), Kubernetes orchestration, Software-Defined Networking (SDN/OpenFlow) & Storage (SDS/Ceph CRUSH), and the AWS Nitro evolution.',
  topics: [
    {
      id: 'u4-m1-cpu-virt',
      eli5: 'Suppose 3 kids want to play video games on 1 PlayStation at the same time. A clever referee (the <strong>Hypervisor</strong>) sits in the middle, gives each kid a turn so fast they think they own the whole console, and stops any kid from pressing the power button (<strong>sensitive instructions</strong>) on everyone else.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Popek+Goldberg+Virtualization+CPU+Virtualization+Binary+Translation+Paravirtualization+Intel+VT-x' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=CPU+Virtualization+Full+Paravirtualization+Hardware+Assisted+VT-x+in+Hindi' },
        { lang: 'Docs', label: 'Intel VT-x Overview', url: 'https://www.intel.com/content/www/us/en/virtualization/virtualization-technology/intel-virtualization-technology.html' }
      ],
      title: '1. Popek–Goldberg Requirements & CPU Virtualization',
      source: 'Unit 4.pdf · Module 1 (Slides 3–18)',
      highYield: true,
      beginner:
        'Virtualization lets one physical computer act like many independent computers (Virtual Machines). For a hypervisor to safely run multiple Guest OSes on one CPU, it must intercept any dangerous ("sensitive") hardware instruction a Guest OS tries to run so the guest cannot hijack the physical machine.',
      analogy:
        '<strong>The Physical Apartment Building Analogy:</strong> One physical building (host server) is divided into locked apartments (VMs). Each tenant (Guest OS) thinks they have their own kitchen, plumbing, and front door. The Building Manager (Hypervisor) sits in the master control room (Ring 0) and intercepts any request to touch the building\'s main electrical panel (sensitive instructions).',
      definition:
        '<strong>Popek–Goldberg Theorem (1974):</strong> A hardware architecture is strictly virtualizable if and only if all <strong>sensitive instructions</strong> are a subset of <strong>privileged instructions</strong> (<code>Sensitive ⊆ Privileged</code>), satisfying Equivalence/Fidelity, Efficiency/Performance, and Resource Control/Safety.',
      technical: `
        <h4>A. Popek–Goldberg (1974) 3 Core Properties</h4>
        <ol>
          <li><strong>Fidelity / Equivalence:</strong> A program in a VM behaves identically to running on bare metal.</li>
          <li><strong>Performance / Efficiency:</strong> The vast majority of guest instructions execute directly on the physical CPU without VMM intervention.</li>
          <li><strong>Safety &amp; Control:</strong> The VMM retains complete control of hardware; no guest can seize another VM's or the host's resources.</li>
        </ol>
        <div class="formula-box">Strict Virtualizability Condition: Sensitive Instructions ⊆ Privileged Instructions</div>
        <h4>B. x86 Privilege Rings &amp; The Early x86 Problem</h4>
        <p>x86 CPUs have 4 hardware privilege rings: <strong>Ring 0</strong> (Kernel Mode - unrestricted) down to <strong>Ring 3</strong> (User Mode - constrained). Without virtualization, OS = Ring 0, Apps = Ring 3. With a hypervisor, the Guest OS is pushed to Ring 1 (<strong>Ring Deprivileging</strong>) while the Hypervisor owns Ring 0.</p>
        <p><strong>The Early x86 Flaw:</strong> Certain x86 instructions (e.g., <code>SGDT</code> - Store Global Descriptor Table Register) were <em>sensitive</em> (read/affect CPU system state) but <em>unprivileged</em> (did NOT trap when run in Ring 1). The guest could silently observe host state, breaking isolation!</p>
        <h4>C. Three Solutions to CPU Virtualization</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Approach</th><th>How It Works</th><th>Example</th><th>Advantage &amp; Limitation</th></tr></thead>
          <tbody>
            <tr><td><strong>Dynamic Binary Translation</strong> (Full Virtualization)</td><td>Hypervisor scans guest kernel code at runtime and rewrites non-trapping sensitive instructions into safe trap-and-emulate sequences.</td><td>Early VMware ESX (1999–2006)</td><td><strong>Pro:</strong> Unmodified Guest OS.<br><strong>Con:</strong> 10%–30% CPU translation overhead.</td></tr>
            <tr><td><strong>Paravirtualization</strong></td><td>Guest OS source code is modified to replace sensitive instructions with explicit <strong>Hypercalls</strong> (Guest OS → Hypervisor, like Syscalls).</td><td>Early Xen, early AWS EC2</td><td><strong>Pro:</strong> Near bare-metal speed.<br><strong>Con:</strong> Cannot run unmodified closed-source OS (e.g., Windows).</td></tr>
            <tr><td><strong>Hardware-Assisted Virtualization</strong></td><td>CPU adds orthogonal modes: <strong>VMX Root</strong> (Hypervisor) &amp; <strong>VMX Non-Root</strong> (Guest OS at Ring 0). Hardware triggers automatic <strong>VM-Exit</strong> &amp; <strong>VM-Entry</strong>.</td><td>Intel VT-x, AMD-V (KVM, modern ESXi)</td><td><strong>Pro:</strong> High speed + unmodified OS.<br><strong>Con:</strong> Requires VT-x / AMD-V CPU.</td></tr>
          </tbody>
        </table></div>
      `,
      diagramId: 'diag-cpu-virt',
      memoryTrick:
        '<strong>"S ⊆ P" + "B-P-H":</strong><br>• Popek–Goldberg: <strong>S</strong>ensitive must be a subset of <strong>P</strong>rivileged (<code>SGDT</code> broke this on old x86!).<br>• 3 Fixes: <strong>B</strong>inary Translation (rewrite instructions), <strong>P</strong>aravirtualization (rewrite OS with Hypercalls), <strong>H</strong>ardware-assisted (Intel VT-x / AMD-V adds VMX Root &amp; Non-Root).',
      mistakes:
        'Thinking Paravirtualization modifies the <em>hardware</em> (it modifies the <em>Guest OS kernel</em>) or confusing <code>Syscall</code> (App → OS) with <code>Hypercall</code> (Guest OS → Hypervisor).',
      exam: {
        twoMark:
          'According to <strong>Popek–Goldberg (1974)</strong>, an architecture is strictly virtualizable if all <em>sensitive instructions</em> are a subset of <em>privileged instructions</em> (<code>Sensitive ⊆ Privileged</code>), ensuring every sensitive guest operation traps to the VMM.',
        fiveMark:
          'Explain why early x86 violated Popek–Goldberg (ring deprivileging + sensitive-but-unprivileged instructions like <code>SGDT</code>), and compare the 3 solutions: Binary Translation, Paravirtualization (Hypercalls), and Hardware-Assisted Virtualization (VT-x/AMD-V, VM-Exit/VM-Entry).',
        tenMark:
          '1. State and explain Popek–Goldberg Virtualization Requirements (Fidelity, Performance, Safety, and <code>Sensitive ⊆ Privileged</code>).<br>2. Explain x86 Privilege Rings (0–3), Ring Deprivileging, and the <code>SGDT</code> trap failure.<br>3. Compare Dynamic Binary Translation, Paravirtualization, and Hardware-Assisted Virtualization (VMX Root/Non-Root, VM-Exit/VM-Entry) with diagrams and trade-offs.',
        keywords: ['Popek-Goldberg', 'Sensitive ⊆ Privileged', 'Ring Deprivileging', 'SGDT', 'Binary Translation', 'Hypercall', 'Intel VT-x / AMD-V', 'VM-Exit / VM-Entry']
      },
      mcq: {
        question: 'Why did early x86 architectures violate the Popek–Goldberg virtualization requirement?',
        options: [
          'They had too many privilege rings (Rings 0–3)',
          'Some sensitive instructions (like SGDT) were unprivileged and did not trap to the VMM',
          'They lacked RAM above 4 GB',
          'They could only run Linux guest operating systems'
        ],
        correct: 1,
        explanation: 'Instructions like SGDT were sensitive (revealed CPU system state) but unprivileged, so executing them in Ring 1 did not trigger a trap to the hypervisor.'
      }
    },
    {
      id: 'u4-m1-mem-io',
      diagramId: 'diag-mem-io-virt',
      eli5: 'Every virtual computer thinks its toy box starts at shelf #1, so the Hypervisor keeps a secret map showing which real shelf each kid actually gets (<strong>EPT/NPT</strong>). For sharing printers and Wi-Fi (<strong>I/O</strong>), they either pass notes slowly (Emulation), drop notes in a fast shared basket (<strong>VirtIO</strong>), or get their own private lane (<strong>SR-IOV</strong>).',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Memory+Virtualization+Shadow+Page+Tables+EPT+NPT+VirtIO+SR-IOV+IOMMU' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Memory+Virtualization+Shadow+Page+Table+EPT+IO+Virtualization+SR-IOV+in+Hindi' },
        { lang: 'Docs', label: 'QEMU VirtIO Docs', url: 'https://wiki.qemu.org/Documentation/Hardware/Virtio' }
      ],
      title: '2. Memory & I/O Virtualization (EPT/NPT, VirtIO, SR-IOV)',
      source: 'Unit 4.pdf · Module 1 (Slides 19–30)',
      highYield: true,
      beginner:
        'Every VM thinks it owns RAM starting at address <code>0</code> and has its own network card and disk. <strong>Memory Virtualization</strong> translates guest memory addresses to real physical RAM, while <strong>I/O Virtualization</strong> connects VMs to physical NICs and disks, either slowly by pretending to be old hardware, or fast via shared queues (VirtIO) or direct hardware slicing (SR-IOV).',
      analogy:
        '<strong>Hotel Room Numbers vs. Building Blueprint:</strong> Each VM thinks its RAM starts at Room 0 (GPA). The hypervisor maps VM1\'s Room 0 to Floor 3 (HPA) and VM2\'s Room 0 to Floor 7 (HPA). For I/O: <em>Full Emulation</em> is translating every letter word-by-word; <em>VirtIO</em> is dropping letters into a shared express tray (Virtqueue); <em>SR-IOV</em> is giving each VIP guest their own dedicated private elevator (Virtual Function).',
      definition:
        '<strong>3-Level Memory Addressing:</strong> <strong>GVA</strong> (Guest Virtual Address, seen by guest app) → <strong>GPA</strong> (Guest Physical Address, seen by guest OS) → <strong>HPA</strong> (Host Physical Address, actual hardware RAM).',
      technical: `
        <h4>A. Memory Virtualization: Shadow Page Tables vs. EPT / NPT</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Feature</th><th>Shadow Page Tables (Software)</th><th>Intel EPT / AMD NPT (Hardware)</th></tr></thead>
          <tbody>
            <tr><td><strong>Translation Path</strong></td><td>Single combined table: <code>GVA → HPA</code></td><td>Two-level hardware walk: <code>GVA → GPA → HPA</code></td></tr>
            <tr><td><strong>Managed By</strong></td><td>Hypervisor software</td><td>CPU / MMU hardware</td></tr>
            <tr><td><strong>Guest Page-Table Updates</strong></td><td>Traps via VM-Exit (guest tables marked read-only)</td><td>No shadow-table synchronization trap</td></tr>
            <tr><td><strong>Performance</strong></td><td>Lower (frequent VM-Exits)</td><td>Higher (TLB &amp; page-walk caches mitigate 2D walk)</td></tr>
          </tbody>
        </table></div>
        <div class="formula-box">Worst-case 4-level EPT walk (without TLB cache): 4 × 4 + 4 = 20 memory references</div>
        <h4>B. I/O Virtualization Mechanisms</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Feature</th><th>Full Device Emulation</th><th>VirtIO (Paravirtualized I/O)</th><th>SR-IOV (Direct Assignment)</th></tr></thead>
          <tbody>
            <tr><td><strong>Mechanism</strong></td><td>Hypervisor imitates physical device (e.g., Intel e1000 NIC)</td><td>Guest uses VirtIO driver (<code>virtio-net</code>, <code>virtio-blk</code>) + shared-memory <strong>Virtqueue</strong></td><td>PCIe NIC exposes 1 <strong>PF</strong> (Physical Function) &amp; many <strong>VFs</strong> (Virtual Functions) assigned to VMs</td></tr>
            <tr><td><strong>VM-Exit Overhead</strong></td><td>Very High (every I/O traps)</td><td>Lower (async batching in Virtqueue)</td><td>Very Low for data path (near bare-metal)</td></tr>
            <tr><td><strong>Isolation</strong></td><td>Hypervisor software</td><td>Hypervisor software</td><td>Hardware <strong>IOMMU</strong> (Intel VT-d / AMD-Vi) isolates DMA</td></tr>
            <tr><td><strong>Best For</strong></td><td>Legacy OS compatibility</td><td>Balanced cloud performance &amp; flexibility</td><td>Ultra-high throughput (100GbE, NFV, HPC)</td></tr>
          </tbody>
        </table></div>
      `,
      memoryTrick:
        '<strong>"GVA → GPA → HPA" &amp; "20 Refs":</strong> 4 levels × 4 + 4 = <strong>20</strong> worst-case EPT memory accesses.<br><strong>I/O Speed Ladder:</strong> <em>Emulation (slowest, e1000) → VirtIO (shared Virtqueue, async) → SR-IOV (PF + VFs + IOMMU for DMA safety, fastest)</em>.',
      mistakes:
        'Forgetting the <strong>IOMMU</strong> (Intel VT-d / AMD-Vi) when explaining SR-IOV! Without IOMMU translating DMA addresses, a VM\'s Virtual Function could overwrite another VM\'s RAM.',
      exam: {
        twoMark:
          '<strong>SR-IOV</strong> (Single Root I/O Virtualization) allows a physical PCIe device to expose one management <strong>Physical Function (PF)</strong> and multiple lightweight <strong>Virtual Functions (VFs)</strong> assigned directly to VMs, using an <strong>IOMMU</strong> for safe DMA isolation.',
        fiveMark:
          'Compare Shadow Page Tables vs. Hardware EPT/NPT (including GVA, GPA, HPA and the 20-reference worst-case walk), or compare Full Emulation, VirtIO (Virtqueues), and SR-IOV.',
        tenMark:
          'Explain both Memory Virtualization (GVA → GPA → HPA, Shadow Page Tables vs. EPT/NPT with the 4×4+4=20 walk calculation) and I/O Virtualization (Full Emulation vs. VirtIO async Virtqueues vs. SR-IOV PF/VF + IOMMU VT-d/AMD-Vi) with a full comparison table.',
        keywords: ['GVA/GPA/HPA', 'Shadow Page Tables', 'EPT / NPT', '20 memory references', 'VirtIO', 'Virtqueue', 'SR-IOV', 'PF / VF', 'IOMMU (VT-d / AMD-Vi)']
      }
    },
    {
      id: 'u4-m2-hypervisors',
      eli5: 'A <strong>Hypervisor</strong> is the boss that creates pretend computers (VMs). A <strong>Type 1</strong> boss runs directly on the metal machine (super fast, used in big clouds), while a <strong>Type 2</strong> boss runs as an app inside Windows or Mac. A <strong>Machine Image</strong> is a photo/cookie-cutter used to stamp out 100 identical VMs in seconds.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Type+1+vs+Type+2+Hypervisor+KVM+Machine+Images+RAW+QCOW2+VMDK+VHDX+AMI' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Hypervisor+Type+1+Type+2+KVM+Virtual+Disk+Formats+QCOW2+RAW+in+Hindi' },
        { lang: 'Docs', label: 'Linux KVM Documentation', url: 'https://www.linux-kvm.org/page/Main_Page' }
      ],
      title: '3. Hypervisors (Type 1, Type 2, KVM) & Machine Images / Disk Formats',
      source: 'Unit 4.pdf · Module 2 (Slides 31–48)',
      highYield: true,
      beginner:
        'A <strong>Hypervisor</strong> (Virtual Machine Monitor / VMM) is the software layer that creates, isolates, and schedules Virtual Machines on physical hardware. Once created, VMs are stamped out rapidly from read-only templates called <strong>Machine Images</strong> stored in virtual disk formats like RAW, QCOW2, VMDK, VHDX, or cloud templates like AMI.',
      analogy:
        '<strong>Cookie Cutter vs. Cookies:</strong> A <strong>Machine Image</strong> is the read-only recipe/cookie cutter; each <strong>VM Instance</strong> is a freshly baked cookie created from it. Need 100 identical web servers? Stamp 100 instances from one image instead of installing Linux 100 times.',
      definition:
        '<strong>Hypervisor (VMM):</strong> The software/firmware layer acting as <em>Resource Manager + Security Guard + VM Controller</em>, allocating CPU/RAM/I/O, enforcing strict VM memory isolation, and managing VM lifecycle states (Running, Paused, Suspended, Migrated).',
      technical: `
        <h4>A. Type 1 vs. Type 2 Hypervisors</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Aspect</th><th>Type 1 (Bare-Metal)</th><th>Type 2 (Hosted)</th></tr></thead>
          <tbody>
            <tr><td><strong>Stack</strong></td><td><code>Hardware → Hypervisor → VM</code></td><td><code>Hardware → Host OS → Hypervisor → VM</code></td></tr>
            <tr><td><strong>CPU Scheduling</strong></td><td>Managed directly by Hypervisor</td><td>Managed mainly by Host OS</td></tr>
            <tr><td><strong>Overhead &amp; Attack Surface</strong></td><td>Lower overhead, smaller attack surface</td><td>Higher overhead, larger attack surface</td></tr>
            <tr><td><strong>Typical Use &amp; Examples</strong></td><td>Cloud / Datacenters: VMware ESXi, Xen, Hyper-V, KVM</td><td>Desktop / Testing: VirtualBox, VMware Workstation</td></tr>
          </tbody>
        </table></div>
        <p><strong>KVM (Kernel-based Virtual Machine):</strong> Loads <code>kvm.ko</code> (<code>kvm-intel.ko</code> / <code>kvm-amd.ko</code>) into the Linux kernel so each VM runs as standard Linux processes/threads scheduled by the Linux <strong>CFS (Completely Fair Scheduler)</strong>. Technically a <em>Linux-kernel-integrated, Type-1-like hypervisor</em>.</p>
        <h4>B. Common Virtual Disk Formats &amp; AMI</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Format</th><th>Full Name / Platform</th><th>Key Features</th></tr></thead>
          <tbody>
            <tr><td><strong>RAW</strong></td><td>Unformatted sector-by-sector disk</td><td>Lowest overhead, fastest I/O, but occupies full allocated size (e.g., 100 GB even if 20 GB used); no native snapshots/compression.</td></tr>
            <tr><td><strong>QCOW2</strong></td><td>QEMU Copy-On-Write v2 (KVM/QEMU)</td><td>Sparse/dynamic growth, backing files (CoW), snapshots, compression, optional encryption.</td></tr>
            <tr><td><strong>VMDK</strong></td><td>Virtual Machine Disk (VMware)</td><td>Native format for VMware ESXi, vSphere, Workstation; supports dynamic or pre-allocated disks.</td></tr>
            <tr><td><strong>VHDX</strong></td><td>Virtual Hard Disk v2 (Microsoft Hyper-V)</td><td>Up to ~64 TB capacity, power-failure resilience, corruption protection (improves on VHD).</td></tr>
            <tr><td><strong>AMI</strong></td><td>Amazon Machine Image (AWS EC2)</td><td><em>Not just a raw disk format</em>, a complete EC2 launch template/package (root volume snapshot + permissions + block device mapping).</td></tr>
          </tbody>
        </table></div>
      `,
      diagramId: 'diag-hypervisors',
      memoryTrick:
        '<strong>Disk Format Mnemonic - "R-Q-V-V-A":</strong> <strong>R</strong>AW (Raw speed, full size), <strong>Q</strong>COW2 (QEMU CoW, snapshots/sparse), <strong>V</strong>MDK (VMware), <strong>V</strong>HDX (Hyper-V, 64TB), <strong>A</strong>MI (AWS template, not a disk format).',
      mistakes:
        'Calling <strong>AMI</strong> a virtual disk format like QCOW2 or VMDK (Unit 4 Slide 47 explicitly warns: AMI is a <em>machine-image package/template</em> for EC2, not simply a virtual disk format) or assuming every QCOW2 file is automatically encrypted.',
      exam: {
        twoMark:
          'A <strong>Type 1 (Bare-Metal) Hypervisor</strong> runs directly on physical hardware (e.g., ESXi, Xen, KVM) with low overhead for datacenters, while a <strong>Type 2 (Hosted) Hypervisor</strong> runs atop a Host OS (e.g., VirtualBox) for desktop testing.',
        fiveMark:
          'Compare Type 1 vs. Type 2 hypervisors, explain how KVM integrates into the Linux kernel using <code>kvm.ko</code> and Linux CFS, and contrast RAW vs. QCOW2 virtual disk formats.',
        tenMark:
          '1. Define Hypervisor (Resource Manager, Security Guard, VM Controller) and VM state transitions.<br>2. Compare Type 1 vs. Type 2 hypervisors and explain KVM\'s kernel-integrated architecture.<br>3. Define Machine Images and compare all 5 formats: RAW, QCOW2, VMDK, VHDX, and AMI.',
        keywords: ['Type 1 vs Type 2', 'KVM (kvm.ko)', 'Linux CFS', 'Machine Image', 'RAW', 'QCOW2', 'VMDK', 'VHDX (64 TB)', 'AMI']
      }
    },
    {
      id: 'u4-m3-resource-virt',
      eli5: '<strong>Live VM Migration</strong> is like moving a sleeping puppy from one bed to another without waking it up: you copy the blanket first, then move the puppy in a tiny 20-millisecond blink! And <strong>VXLAN</strong> lets a giant cloud create 16 million separate invisible hallways instead of running out at 4,094 (VLAN).',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Live+VM+Migration+Pre-copy+Stop+and+Copy+VLAN+802.1Q+vs+VXLAN' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Live+VM+Migration+Storage+Network+Virtualization+VLAN+VXLAN+in+Hindi' },
        { lang: 'Docs', label: 'Open vSwitch Docs', url: 'https://docs.openvswitch.org/en/latest/' }
      ],
      title: '4. Resource Virtualization: Live VM Migration, SDS & Network Virtualization (VLAN vs VXLAN)',
      source: 'Unit 4.pdf · Module 3 (Slides 49–65)',
      highYield: true,
      beginner:
        'Virtualization extends beyond CPUs to entire servers (boosting utilization from 5–15% bare-metal to 70–85%), storage pools, and software networks. Crucially, <strong>Live VM Migration</strong> moves a running VM from one physical server to another with virtually zero downtime, while <strong>VXLAN</strong> breaks the 4,094-network limit of traditional VLANs to isolate millions of cloud tenants.',
      analogy:
        '<strong>Moving House Without Waking the Guests (Live Migration):</strong> First you copy all the furniture while the family keeps living in House A (Pre-copy). Any room they mess up gets re-copied in quick rounds (Dirty-page tracking). Finally, you ask them to blink for 20 milliseconds while they step into House B (Stop-and-Copy), and life resumes seamlessly.',
      definition:
        '<strong>Live VM Migration:</strong> Moving a running VM\'s memory, CPU state, and network identity from a source physical host to a destination host without shutting down the guest OS or interrupting active applications.',
      technical: `
        <h4>A. 4-Step Live VM Migration Algorithm (Pre-Copy, e.g., VMware vMotion / KVM)</h4>
        <ol>
          <li><strong>VM Executing on Source Host:</strong> Guest OS, apps, and memory run normally.</li>
          <li><strong>Iterative Page Transfer (Pre-copy):</strong> (a) Initial copy transfers all RAM pages; (b) <em>Dirty-page tracking</em> logs pages modified during transfer; (c) Iterative rounds re-copy only dirty pages while VM keeps running.</li>
          <li><strong>Stop-and-Copy (Brief Pause):</strong> Source VM pauses briefly (~20 ms example) to copy remaining dirty pages, CPU registers, and device state.</li>
          <li><strong>VM Resumes on Destination Host:</strong> Destination restores state and takes over; source VM is deactivated.</li>
        </ol>
        <h4>B. 3-Layer Storage Virtualization (SDS Stack)</h4>
        <ul>
          <li><strong>Layer 1 - SDS Management:</strong> Dynamic thin provisioning, replication, erasure coding (data + parity fragments), and storage tiering.</li>
          <li><strong>Layer 2 - Storage Abstraction:</strong> SAN block (iSCSI, FC), NAS file (NFS, SMB), and Object storage (S3/Swift).</li>
          <li><strong>Layer 3 - Commodity x86 Server Nodes:</strong> x86 CPU + DRAM + NVMe SSD + SSD interconnected via high-speed network.</li>
        </ul>
        <h4>C. Network Virtualization: vSwitch, VLAN (802.1Q) &amp; VXLAN</h4>
        <ul>
          <li><strong>Virtual Switch (vSwitch / Open vSwitch - OVS):</strong> Software Layer 2 switch forwarding frames between vNICs on the same host without hitting physical cables, or out via the physical NIC for external hosts.</li>
          <li><strong>VLAN (IEEE 802.1Q):</strong> Inserts a <strong>12-bit VLAN ID (VID)</strong> into Ethernet frames → <code>2¹² = 4,096</code> IDs (IDs <code>0</code> and <code>4095</code> reserved → <strong>4,094 usable VLANs</strong>). Insufficient for multi-tenant clouds!</li>
          <li><strong>VXLAN (Virtual Extensible LAN):</strong> Encapsulates Layer 2 frames over a Layer 3 IP network using a <strong>24-bit VNI (VXLAN Network Identifier)</strong> → <code>2²⁴ = 16,777,216</code> isolated virtual networks!</li>
        </ul>
      `,
      diagramId: 'diag-live-migration',
      memoryTrick:
        '<strong>Numbers to Memorize:</strong><br>• Server utilization jump: <code>5–15% → 70–85%</code><br>• VLAN (802.1Q): <code>12 bits → 4,096 total → 4,094 usable</code> (0 &amp; 4095 reserved)<br>• VXLAN: <code>24 bits → 16,777,216 VNIs</code> (~16.7M).',
      mistakes:
        'Saying IEEE 802.1Q gives 4,096 usable VLANs (Slide 64 explicitly emphasizes: <strong>4,094 usable VLAN IDs</strong> because 0 and 4095 are reserved) or thinking a vSwitch eliminates physical NICs for cross-host traffic.',
      exam: {
        twoMark:
          'Traditional <strong>IEEE 802.1Q VLANs</strong> use a 12-bit ID supporting only 4,094 usable Layer 2 networks, whereas <strong>VXLAN</strong> encapsulates Layer 2 over Layer 3 IP using a 24-bit VNI supporting <code>2²⁴ = 16,777,216</code> isolated tenant networks.',
        fiveMark:
          'Explain the 4-step Pre-copy Live VM Migration algorithm (Executing → Iterative Dirty-Page Pre-copy → Stop-and-Copy → Resume) and why it minimizes application downtime.',
        tenMark:
          '1. Explain Server Virtualization benefits (utilization 5–15% to 70–85%) and the complete 4-step Live VM Migration algorithm.<br>2. Describe the 3-Layer Storage Virtualization stack (SDS Management, Storage Abstraction, Commodity x86 nodes).<br>3. Explain Network Virtualization: vSwitch/Open vSwitch packet flow, IEEE 802.1Q VLAN tagging (4,094 limit), and how VXLAN (24-bit VNI, L2-over-L3) solves multi-tenant cloud scale.',
        keywords: ['Pre-copy', 'Dirty-page tracking', 'Stop-and-Copy', 'Thin Provisioning', 'Erasure Coding', 'Open vSwitch', 'IEEE 802.1Q (4,094)', 'VXLAN (24-bit VNI, 16.77M)']
      },
      mcq: {
        question: 'How many usable VLAN IDs are available in standard IEEE 802.1Q, and how does VXLAN overcome this limit?',
        options: [
          '4,096 usable VLANs; VXLAN uses a 16-bit VNI for 65,536 networks',
          '4,094 usable VLANs (0 and 4095 reserved); VXLAN uses a 24-bit VNI for 16,777,216 networks',
          '1,024 usable VLANs; VXLAN uses a 32-bit VNI',
          '4,094 usable VLANs; VXLAN uses a 12-bit VNI over Layer 2'
        ],
        correct: 1,
        explanation: 'Unit 4 Slides 64–65: 12-bit VID gives 4,096 values, with 0 and 4095 reserved leaving 4,094 usable VLANs. VXLAN uses a 24-bit VNI (2²⁴ = 16,777,216) encapsulated over Layer 3 IP.'
      }
    },
    {
      id: 'u4-m4-containers',
      eli5: 'A <strong>Virtual Machine</strong> is a whole house with its own kitchen and plumbing (heavy and slow to build). A <strong>Container</strong> is a neat lunchbox inside one shared kitchen: <strong>Namespaces</strong> keep each lunchbox separate so they can\'t see each other, <strong>cgroups</strong> limit how much food each eats, and <strong>OverlayFS</strong> shares the same base recipe without copying it 50 times.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Containers+vs+Virtual+Machines+Linux+Namespaces+cgroups+OverlayFS+Docker+architecture' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Docker+Containers+vs+Virtual+Machines+Namespaces+cgroups+OverlayFS+in+Hindi' },
        { lang: 'Docs', label: 'Docker Overview Docs', url: 'https://docs.docker.com/get-started/docker-overview/' }
      ],
      title: '5. Containerization, Linux Kernel Primitives & Docker Architecture',
      source: 'Unit 4.pdf · Module 4 (Slides 66–83)',
      highYield: true,
      beginner:
        'Virtual Machines virtualize <em>hardware</em> and boot a full Guest OS (taking 30–120 seconds and gigabytes of RAM). <strong>Containers</strong> virtualize the <em>OS kernel interface</em>, sharing the host Linux kernel while isolating processes so they boot in milliseconds and take only megabytes.',
      analogy:
        '<strong>Houses vs. Apartments Sharing Utilities:</strong> A <strong>VM</strong> is a standalone house with its own water tank, generator, and foundation (full Guest OS). A <strong>Container</strong> is a studio apartment in one building sharing the same central plumbing and electricity (shared Host OS Kernel), separated by locked walls (<strong>Namespaces</strong>), utility meters (<strong>cgroups</strong>), and shared paint/blueprints (<strong>OverlayFS</strong>).',
      definition:
        '<strong>Containers:</strong> Standard Linux processes isolated by three kernel subsystems: <strong>Namespaces</strong> (what a process can see), <strong>Control Groups / cgroups</strong> (how much CPU/RAM it can use), and <strong>OverlayFS</strong> (Copy-on-Write layered filesystem).',
      technical: `
        <h4>A. Virtual Machines vs. Containers (Slide 68)</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Metric</th><th>Virtual Machines (VMs)</th><th>Containers</th></tr></thead>
          <tbody>
            <tr><td><strong>Abstraction Boundary</strong></td><td>Virtual Hardware (vCPU, vRAM, BIOS)</td><td>OS Kernel Syscall Interface</td></tr>
            <tr><td><strong>Guest OS</strong></td><td>Full OS instance per VM</td><td>Shared Host OS Kernel</td></tr>
            <tr><td><strong>Boot Time</strong></td><td>30–120 Seconds</td><td>Milliseconds to 1–2 Seconds</td></tr>
            <tr><td><strong>Memory / Disk Size</strong></td><td>1–8 GB RAM / 10–50 GB Disk</td><td>10–100 MB RAM / 50–500 MB Disk</td></tr>
            <tr><td><strong>Security Isolation</strong></td><td>Strong (Hardware VT-x boundary)</td><td>OS Process Isolation (shared kernel syscall surface)</td></tr>
          </tbody>
        </table></div>
        <h4>B. The 3 Linux Kernel Mechanisms</h4>
        <ol>
          <li><strong>Linux Namespaces (Visibility Isolation - 7 Types):</strong>
            <code>PID</code> (process tree, PID 1), <code>NET</code> (IPs, interfaces, routing), <code>MNT</code> (filesystem mounts), <code>IPC</code> (message queues/shared mem), <code>UTS</code> (hostname), <code>USER</code> (UID/GID mapping), <code>CGROUP</code> (cgroup hierarchy view).</li>
          <li><strong>Control Groups / cgroups (Resource Limits):</strong> CPU throttling via Linux CFS bandwidth controller (<code>cpu.cfs_period_us</code> e.g. 100 ms, <code>cpu.cfs_quota_us</code> e.g. 50 ms) and RAM enforcement via <code>memory.max</code>.</li>
          <li><strong>OverlayFS (Copy-on-Write Layering):</strong> Combines immutable read-only image layers (<strong>LowerDir</strong>: Base OS → Runtime → App) + thin container writable layer (<strong>UpperDir</strong>) into a single <strong>Merged View</strong>. 50 containers share one LowerDir on disk; deleting a container deletes only its UpperDir.</li>
        </ol>
        <h4>C. Docker &amp; OCI Architecture + <code>docker run</code> Workflow</h4>
        <ul>
          <li><strong>3 Pillars:</strong> Docker CLI (REST client) → Docker Host → Docker Hub (Registry).</li>
          <li><strong>Inside Docker Host (Top to Bottom):</strong> <code>dockerd</code> (REST API, build/pull/networks) - <em>gRPC</em>→ <code>containerd</code> (CNCF high-level runtime, image snapshots) → <code>containerd-shim</code> (enables <em>daemonless containers</em> so containers survive <code>dockerd</code> restarts) → <code>runc</code> (OCI low-level runtime calling kernel Namespaces &amp; cgroups).</li>
        </ul>
      `,
      diagramId: 'diag-docker-oci',
      memoryTrick:
        '<strong>"N-C-O" Kernel Trio &amp; "P-N-M-I-U-U-C" Namespaces:</strong><br>• <strong>N</strong>amespaces = What you <em>See</em> | <strong>c</strong>groups = What you <em>Spend</em> (<code>memory.max</code>, <code>cfs_quota_us</code>) | <strong>O</strong>verlayFS = What you <em>Store</em> (LowerDir RO + UpperDir RW).<br>• Docker stack: <code>CLI → dockerd → containerd → shim → runc → Linux Kernel</code>.',
      mistakes:
        'Saying containers include their own Linux kernel (they share the host kernel; LowerDir only has user-space libs like <code>glibc</code>) or forgetting why <code>containerd-shim</code> exists (daemonless containers, if <code>dockerd</code> crashes, containers keep running).',
      exam: {
        twoMark:
          '<strong>Linux Namespaces</strong> isolate what a container can <em>see</em> (PID, NET, MNT, UTS, IPC, USER, CGROUP), whereas <strong>cgroups</strong> limit how much hardware resources (CPU via <code>cpu.cfs_quota_us</code> and RAM via <code>memory.max</code>) a container can <em>consume</em>.',
        fiveMark:
          'Compare VMs vs. Containers across 5 metrics, and explain how OverlayFS (LowerDir + UpperDir → Merged View) saves disk space when running 50 identical containers.',
        tenMark:
          '1. Compare VMs vs. Containers.<br>2. Detail all 3 Linux kernel primitives: 7 Namespaces, cgroups (CPU CFS parameters &amp; <code>memory.max</code>), and OverlayFS (LowerDir, UpperDir, Merged View).<br>3. Trace the complete 6-step <code>docker run -d nginx</code> workflow through Docker CLI, <code>dockerd</code>, Docker Hub, <code>containerd</code>, <code>runc</code> shim, and the Linux Kernel.',
        keywords: ['Namespaces (PID/NET/MNT/UTS/IPC/USER/CGROUP)', 'cgroups', 'cpu.cfs_quota_us', 'memory.max', 'OverlayFS (LowerDir/UpperDir)', 'dockerd', 'containerd', 'runc shim', 'OCI']
      },
      mcq: {
        question: 'In Docker\'s OverlayFS storage driver, which layer stores runtime modifications made while a container is running, and what happens when the container is deleted?',
        options: [
          'LowerDir; all shared image layers are deleted',
          'UpperDir; only this thin writable layer is deleted while LowerDir remains untouched',
          'Merged View; it permanently overwrites the Base OS image',
          'cgroup layer; memory.max is reset'
        ],
        correct: 1,
        explanation: 'Unit 4 Slides 75–76: LowerDir holds immutable read-only image layers shared across containers; UpperDir is the thin writable runtime layer deleted when the container is destroyed.'
      }
    },
    {
      id: 'u4-m5-kubernetes',
      eli5: 'If Docker puts apps into neat boxes (containers), <strong>Kubernetes</strong> is the smart warehouse manager. It puts boxes on shelves that have room (<strong>Scheduler</strong>), replaces broken boxes automatically (<strong>Self-Healing</strong>), and adds extra boxes when the store gets crowded (<strong>Auto-Scaling</strong>).',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Kubernetes+Architecture+Control+Plane+kube-apiserver+etcd+kubelet+kube-proxy+Pods' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Kubernetes+Architecture+Master+Worker+Nodes+Pods+in+Hindi' },
        { lang: 'Docs', label: 'Kubernetes Components Docs', url: 'https://kubernetes.io/docs/concepts/overview/components/' }
      ],
      title: '6. Container Orchestration & Kubernetes (K8s) Architecture',
      source: 'Unit 4.pdf · Module 5 (Slides 84–107)',
      highYield: true,
      beginner:
        'Docker runs containers on a single machine, but real cloud apps have hundreds of microservice containers across dozens of servers. <strong>Kubernetes (K8s)</strong> is an automated container orchestration platform that places containers on healthy nodes, restarts crashed ones, scales replicas up/down with traffic, and rolls out updates without downtime.',
      analogy:
        '<strong>Air Traffic Control &amp; Airport Gates:</strong> The <strong>Control Plane</strong> is the Air Traffic Control Tower, <code>kube-apiserver</code> is the radio desk, <code>etcd</code> is the master flight logbook, <code>kube-scheduler</code> assigns planes to gates (nodes) with enough space, and <code>kube-controller-manager</code> fixes any delayed/crashed flights. The <strong>Worker Nodes</strong> are the runways where <code>kubelet</code> (ground crew) and <code>containerd</code> actually run the Pods.',
      definition:
        '<strong>Kubernetes (K8s):</strong> An open-source container orchestration system using a Master–Worker topology to automate scheduling, self-healing, auto-scaling, and rolling updates of containerized workloads.',
      technical: `
        <h4>A. Four Core Orchestration Responsibilities</h4>
        <ol>
          <li><strong>Scheduling (<code>kube-scheduler</code>):</strong> Places Pods onto worker nodes with sufficient CPU/RAM, affinity/anti-affinity, and taint/toleration constraints.</li>
          <li><strong>Self-Healing:</strong> Restarts exited containers (restart policy), replaces failed replicas (controller), and reschedules Pods from dead nodes onto healthy nodes.</li>
          <li><strong>Auto-Scaling:</strong> <strong>HPA</strong> (Horizontal Pod Autoscaler - scales Pod replica count), <strong>VPA</strong> (Vertical Pod Autoscaler - adjusts CPU/RAM requests), and <strong>Cluster Autoscaler</strong> (adds/removes cluster nodes).</li>
          <li><strong>Zero-Downtime Rolling Updates:</strong> Gradually starts new-version Pods, verifies readiness probes, and terminates old Pods (goal, not unconditional guarantee, requires proper readiness probes &amp; capacity).</li>
        </ol>
        <h4>B. Kubernetes Master–Worker Architecture</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Plane</th><th>Component</th><th>Role &amp; Function</th></tr></thead>
          <tbody>
            <tr><td><strong>Control Plane</strong></td><td><code>kube-apiserver</code></td><td>Front door &amp; central hub; exposes REST API; only component talking directly to <code>etcd</code>.</td></tr>
            <tr><td><strong>Control Plane</strong></td><td><code>etcd</code></td><td>Distributed key-value store; single source of truth for all cluster state &amp; configs.</td></tr>
            <tr><td><strong>Control Plane</strong></td><td><code>kube-scheduler</code></td><td>Watches unassigned Pods and binds them to optimal Worker Nodes.</td></tr>
            <tr><td><strong>Control Plane</strong></td><td><code>kube-controller-manager</code></td><td>Runs reconciliation loops (NodeController, ReplicationController) comparing actual vs. desired state.</td></tr>
            <tr><td><strong>Worker Node</strong></td><td><code>kubelet</code></td><td>Node agent; reads PodSpecs from API server, directs runtime, reports node/pod health.</td></tr>
            <tr><td><strong>Worker Node</strong></td><td><code>kube-proxy</code></td><td>Maintains <code>iptables</code>/IPVS rules for Kubernetes Service networking &amp; load balancing.</td></tr>
            <tr><td><strong>Worker Node</strong></td><td><code>containerd</code> + <strong>Pods</strong></td><td>CRI runtime pulling images/running containers; a <strong>Pod</strong> is the smallest deployable unit (1+ tightly coupled containers sharing network/IP/storage).</td></tr>
          </tbody>
        </table></div>
        <h4>C. 5-Step <code>kubectl apply -f deployment.yaml</code> Workflow</h4>
        <p><strong>1. Submit</strong> (<code>kubectl</code> → <code>kube-apiserver</code> validates &amp; writes to <code>etcd</code>) → <strong>2. Reconcile</strong> (<code>kube-controller-manager</code> creates Pod objects) → <strong>3. Schedule</strong> (<code>kube-scheduler</code> assigns Worker Node) → <strong>4. Execute</strong> (<code>kubelet</code> tells <code>containerd</code> to pull image &amp; start Pod) → <strong>5. Route</strong> (<code>kube-proxy</code> updates network rules).</p>
      `,
      diagramId: 'diag-k8s-arch',
      memoryTrick:
        '<strong>Control Plane = "A-E-S-C"</strong> (<em>API Server, Etcd, Scheduler, Controller-Manager</em>).<br><strong>Worker Node = "K-K-C-P"</strong> (<em>Kubelet, Kube-proxy, Containerd, Pods</em>).<br><strong>Workflow = "S-R-S-E-R":</strong> <em>Submit → Reconcile → Schedule → Execute → Route</em>.',
      mistakes:
        'Saying a <em>container</em> is the smallest deployable unit in Kubernetes (it is a <strong>Pod</strong>), or thinking <code>kube-scheduler</code> talks directly to <code>etcd</code> (ONLY <code>kube-apiserver</code> communicates directly with <code>etcd</code>!).',
      exam: {
        twoMark:
          'A <strong>Pod</strong> is the smallest deployable computing unit in Kubernetes, encapsulating one or more tightly coupled containers that share a network IP, ports, and storage volumes.',
        fiveMark:
          'Explain the 4 responsibilities of Kubernetes orchestration (Scheduling, Self-Healing, Auto-Scaling [HPA/VPA/Cluster], Zero-Downtime Rolling Updates) and trace the 5-step <code>kubectl apply</code> workflow.',
        tenMark:
          'Draw the Kubernetes Master–Worker architecture diagram and explain every Control Plane component (<code>kube-apiserver</code>, <code>etcd</code>, <code>kube-scheduler</code>, <code>kube-controller-manager</code>) and Worker Node component (<code>kubelet</code>, <code>kube-proxy</code>, <code>containerd</code>, <code>Pods</code>), followed by the 5-step deployment workflow and HPA/VPA/Cluster Autoscaler.',
        keywords: ['Pod', 'kube-apiserver', 'etcd', 'kube-scheduler', 'kube-controller-manager', 'kubelet', 'kube-proxy', 'containerd', 'HPA / VPA']
      }
    },
    {
      id: 'u4-m6-sdn-sds',
      eli5: 'In old networks, every traffic light had to guess where cars should go. <strong>SDN</strong> puts one smart traffic controller in a tower watching the whole city and telling every light what to do using <strong>OpenFlow</strong>. And <strong>Ceph CRUSH</strong> is a math trick that tells you which shelf holds a book without asking a central librarian.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Software+Defined+Networking+SDN+OpenFlow+Software+Defined+Storage+Ceph+CRUSH' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=SDN+Software+Defined+Networking+OpenFlow+SDS+Ceph+CRUSH+in+Hindi' },
        { lang: 'Docs', label: 'Ceph CRUSH Architecture', url: 'https://docs.ceph.com/en/latest/architecture/' }
      ],
      title: '7. Software-Defined Networking (SDN) & Software-Defined Storage (SDS / Ceph CRUSH)',
      source: 'Unit 4.pdf · Module 6 (Slides 108–129)',
      highYield: true,
      beginner:
        'In traditional networks and storage arrays, the "brain" (decision logic) is locked inside expensive vendor hardware. <strong>SDN</strong> pulls the networking brain out into a centralized software controller, while <strong>SDS</strong> pools disks from cheap commodity x86 servers into one elastic storage cluster managed by software, using algorithms like Ceph\'s <strong>CRUSH</strong> instead of slow central lookup tables.',
      analogy:
        '<strong>City Traffic Control vs. Independent Intersections:</strong> Traditional networking is every traffic light deciding on its own (OSPF/BGP inside each box). <strong>SDN</strong> is a central Traffic Command Center (Controller) viewing the whole city map and programming all lights below via OpenFlow. <strong>CRUSH</strong> is a deterministic formula on a library card: instead of asking a central librarian where 10 million books sit, every reader computes the exact shelf from the Book ID + Library Map.',
      definition:
        '<strong>SDN (Software-Defined Networking):</strong> Decouples the network <em>Control Plane</em> (decision-making logic) from the <em>Data Plane</em> (packet-forwarding hardware) using Northbound APIs (to apps) and Southbound APIs like <strong>OpenFlow</strong> (to switches).',
      technical: `
        <h4>A. SDN 3-Plane Architecture</h4>
        <ol>
          <li><strong>Application Plane:</strong> Traffic Engineering, Load Balancing, Network Security, QoS, Policy Management, Monitoring &amp; Analytics. Communicates via <strong>Northbound APIs</strong>.</li>
          <li><strong>Control Plane (Centralized SDN Controller):</strong> 6 core functions - <em>Global Network View, Policy Enforcement, Flow Management, Path Computation, Topology Discovery, Application Logic</em>. A <strong>flow</strong> is a group of packets sharing match fields (src/dst IP, protocol, port).</li>
          <li><strong>Data Plane (Forwarding Layer):</strong> Physical/virtual switches (SW1, SW3…) that forward packets using flow tables installed by the controller via <strong>Southbound APIs (OpenFlow)</strong>.</li>
        </ol>
        <p><strong>University Video QoS Example:</strong> QoS App (App Plane) → Northbound API → Controller checks topology &amp; computes priority path → Southbound OpenFlow pushes flow rules → Data Plane switches prioritize lecture video over downloads.</p>
        <h4>B. Software-Defined Storage (SDS) &amp; Ceph CRUSH Algorithm</h4>
        <ul>
          <li><strong>Scale-Out Architecture:</strong> Adds standard commodity x86 servers (NVMe, SATA SSD/HDD, x86 CPU, NICs) to scale capacity &amp; throughput linearly (note: usable capacity &lt; raw due to replication/erasure coding/metadata).</li>
          <li><strong>Ceph CRUSH (Controlled Replication Under Scalable Hashing):</strong> Eliminates any central object-location lookup table. Clients and OSDs compute placement deterministically:</li>
        </ul>
        <div class="formula-box">Storage Location = CRUSH(Object ID, Cluster Map, Placement Rules)</div>
        <p>The Cluster Map models physical failure domains (<code>Datacenters → Rooms → Rows → Racks → Hosts → OSD Disks</code>), allowing rules like placing 3 replicas across 3 separate racks/power zones, with controlled rebalancing when nodes join or fail.</p>
      `,
      diagramId: 'diag-sdn-arch',
      memoryTrick:
        '<strong>SDN Compass:</strong> <strong>North</strong>bound = Apps (above Controller); <strong>South</strong>bound = OpenFlow to Switches (below Controller).<br><strong>CRUSH:</strong> <em>Controlled Replication Under Scalable Hashing</em> = Formula beats Lookup Table!',
      mistakes:
        'Reversing Northbound and Southbound APIs, or describing CRUSH as a simple modulo hash (<code>hash % N</code>), Slide 126 &amp; Unit 5 Slide 35 explicitly note CRUSH is <em>not</em> a simple modulo hash because it enforces physical failure-domain rules.',
      exam: {
        twoMark:
          '<strong>SDN</strong> separates the network Control Plane (centralized controller) from the Data Plane (packet-forwarding switches), communicating downward with switches via Southbound protocols like <strong>OpenFlow</strong> and upward with network apps via <strong>Northbound APIs</strong>.',
        fiveMark:
          'Explain the 3 planes of SDN (Application, Control, Data), list the 6 SDN Controller functions, and trace the University Video QoS workflow.',
        tenMark:
          '1. Contrast Traditional Networking (coupled control/forwarding, BGP/OSPF, vendor lock-in) with SDN.<br>2. Detail the 3-plane SDN architecture (Northbound APIs, 6 Controller functions, Flow tables, OpenFlow Southbound APIs, Data Plane).<br>3. Explain SDS Scale-Out architecture and the Ceph CRUSH algorithm (<code>CRUSH(Object ID, Cluster Map)</code>), failure domains, and why it outperforms central lookup tables.',
        keywords: ['Control Plane vs Data Plane', 'Northbound API', 'Southbound API (OpenFlow)', 'Flow Table', 'SDS Scale-Out', 'Ceph CRUSH', 'Failure Domains']
      }
    },
    {
      id: 'u4-m7-aws-nitro',
      diagramId: 'diag-aws-nitro',
      eli5: 'At first, AWS had a helper program (<strong>Dom0</strong>) on the main computer brain that ate 15-30% of the power just to run cables and disks (the <strong>Hypervisor Tax</strong>). With <strong>AWS Nitro</strong>, AWS plugged in special helper chips (Nitro Cards) to do all the boring cable/disk work, giving customers almost 100% of the main brain.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=AWS+Nitro+System+vs+Legacy+Xen+Hypervisor+Dom0+Hypervisor+Tax' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=AWS+Nitro+System+Architecture+Xen+Dom0+in+Hindi' },
        { lang: 'Docs', label: 'AWS Nitro System', url: 'https://aws.amazon.com/ec2/nitro/' }
      ],
      title: '8. Case Study: Evolution of Amazon EC2 (Legacy Xen vs. AWS Nitro)',
      source: 'Unit 4.pdf · Module 7 (Slides 130–138)',
      highYield: true,
      beginner:
        'When AWS launched EC2 in 2006, it used the Xen hypervisor, where a special management VM (<strong>Dom0</strong>) consumed 15–30% of every server\'s CPU and RAM just to emulate networks and disks, the <strong>"Hypervisor Tax"</strong>. In 2017, AWS introduced the <strong>Nitro System</strong>, moving all networking, storage, and security work onto dedicated PCIe hardware cards (ASICs) so customers get nearly 100% of the physical server.',
      analogy:
        '<strong>Hotel Receptionist vs. Automated Smart-Card Kiosks:</strong> In Era 1 (Xen/Dom0), 3 out of 10 hotel staff (CPU cores) stood in the lobby checking IDs and carrying luggage for every guest, and one loud tour group (Noisy Neighbor) starved everyone else. In Era 2 (AWS Nitro), dedicated automated kiosks (Nitro PCIe ASICs) handle doors, baggage, and security at wire speed, freeing almost 100% of the hotel resources for guests.',
      definition:
        '<strong>The "Hypervisor Tax" (Legacy Xen):</strong> The 15%–30% physical CPU and RAM overhead consumed by Xen\'s privileged <code>Dom0</code> management VM to perform software network and EBS storage emulation.',
      technical: `
        <h4>Era 1: Legacy Xen &amp; The Breaking Point (2006–mid-2010s)</h4>
        <ul>
          <li><strong>Dom0 Bottleneck:</strong> Every network packet, EBS I/O, and security check passed through software in <code>Dom0</code> on the host CPU (15%–30% CPU/RAM tax).</li>
          <li><strong>Noisy Neighbor Problem:</strong> Heavy I/O from one tenant forced <code>Dom0</code> to steal CPU cycles, causing latency spikes and jitter for other tenants.</li>
          <li><strong>Breaking Point:</strong> 10–100 Gbps NICs + NVMe SSDs (hundreds of thousands of IOPS) overwhelmed software emulation on host CPUs.</li>
        </ul>
        <h4>Era 2: Modern AWS Nitro System (2017+)</h4>
        <ul>
          <li><strong>Minimalist Nitro Hypervisor:</strong> Dom0 eliminated; lightweight KVM-based core only allocates CPU cores and memory, zero I/O emulation.</li>
          <li><strong>4 Dedicated Nitro PCIe ASICs:</strong> (1) <em>Nitro Card for VPC Networking</em> (line-rate routing, encapsulation, security groups), (2) <em>Nitro Card for EBS Storage</em> (hardware NVMe emulation + encryption), (3) <em>Nitro Card for Local Storage</em> (NVMe RAID), (4) <em>Nitro Security Chip</em> (hardware root of trust, firmware validation).</li>
        </ul>
        <div class="table-wrap"><table>
          <thead><tr><th>Dimension</th><th>Era 1: Legacy Xen (Software)</th><th>Era 2: AWS Nitro (Hardware Offload)</th></tr></thead>
          <tbody>
            <tr><td><strong>I/O &amp; Storage Processing</strong></td><td>Software emulation in Dom0 VM on host CPU</td><td>Dedicated PCIe ASICs (Nitro Cards)</td></tr>
            <tr><td><strong>CPU/RAM Delivery</strong></td><td>~70%–85% available to customer</td><td>Nearly 100% available to customer</td></tr>
            <tr><td><strong>Latency &amp; Jitter</strong></td><td>High latency; noisy neighbor risk</td><td>Wire-speed, deterministic, jitter-free</td></tr>
            <tr><td><strong>Security Isolation</strong></td><td>Software boundary (Dom0/Hypervisor)</td><td>Hardware root of trust (Nitro Security Chip)</td></tr>
            <tr><td><strong>Bare Metal &amp; CPUs</strong></td><td>Impossible; coupled to x86</td><td>Full Bare Metal EC2; modular (Graviton ARM, AI chips)</td></tr>
          </tbody>
        </table></div>
      `,
      memoryTrick:
        '<strong>Xen = Dom0 Tax (15–30% lost) + Noisy Neighbor</strong>.<br><strong>Nitro = 4 PCIe ASIC Cards (VPC, EBS, Local NVMe, Security Chip) + Nearly 100% CPU/RAM + Graviton/Bare-Metal</strong>.',
      mistakes:
        'Thinking Nitro has <em>no</em> hypervisor at all, it still has a tiny, lightweight KVM-based Nitro Hypervisor for CPU/memory partitioning (except on Bare Metal instances), while offloading I/O and security to Nitro Cards.',
      exam: {
        twoMark:
          'The <strong>Hypervisor Tax</strong> in legacy Xen EC2 was the 15%–30% host CPU and RAM consumed by the privileged <code>Dom0</code> VM for software network and storage emulation, causing noisy-neighbor latency.',
        fiveMark:
          'Compare Era 1 Legacy Xen vs. Era 2 AWS Nitro across I/O processing, CPU/RAM delivery, latency/jitter, security isolation, and bare-metal capability.',
        tenMark:
          'Trace the evolution of Amazon EC2 from Legacy Xen (Dom0 bottleneck, 15–30% Hypervisor Tax, Noisy Neighbor, 100GbE/NVMe breaking point) to the AWS Nitro System (elimination of Dom0, lightweight KVM hypervisor, all 4 Nitro PCIe ASICs, Graviton/Bare-metal enablement) with a full comparison matrix.',
        keywords: ['Xen', 'Dom0', 'Hypervisor Tax (15-30%)', 'Noisy Neighbor', 'AWS Nitro System', 'PCIe ASICs', 'Nitro Security Chip', 'Graviton']
      }
    }
  ]
};
