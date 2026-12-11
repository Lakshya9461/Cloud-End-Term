/* Unit 5: Cloud Storage, Security, and Cloud Applications (Modules 1–10) */
window.CLOUD_DATA = window.CLOUD_DATA || {};

window.CLOUD_DATA.unit5 = {
  id: 'unit5',
  number: 'Unit 5',
  title: 'Cloud Storage, Security & Cloud Applications',
  source: 'Unit 5.pdf (93 slides, Modules 1–10) + Lecture 5 (SLA) & Lecture 6 (Cloud Security)',
  overview:
    'Unit 5 covers the data, protection, operations, and application layer of cloud computing: Storage as a Service (STaaS), SLAs and Storage Tiering, Block/File/Object storage paradigms, Distributed File Systems (HDFS & CephFS), Cloud Object Storage (Amazon S3, OpenStack Swift, Ceph RGW), IAM (AuthN/AuthZ, RBAC/ABAC, Implicit/Explicit Deny), Encryption (TLS, IPSec, MACsec) & Network Isolation (SG vs NACL), Shared Responsibility & Privacy (GDPR, HIPAA, Masking/Tokenization/Differential Privacy), Disaster Recovery (RPO/RTO & DR spectrum), Observability & FinOps, and Twelve-Factor Cloud-Native Apps (Netflix & Spotify case studies).',
  topics: [
    {
      id: 'u5-m1-staas-sla',
      diagramId: 'diag-storage-tiers',
      eli5: '<strong>Durability</strong> means your toy will NEVER get lost (11 nines = 99.999999999% safe!). <strong>Availability</strong> means the toy chest is unlocked right now when you want to play. <strong>Storage Tiers</strong> let you pay cheap rent for toys you only open once a year (Glacier / Deep Archive).',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Cloud+Storage+STaaS+Durability+vs+Availability+Storage+Tiers+Hot+Cold+Glacier+SLA' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Cloud+Storage+Concepts+STaaS+Storage+Tiers+SLA+in+Hindi' },
        { lang: 'Docs', label: 'Amazon S3 Storage Classes', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' }
      ],
      title: '1. Cloud Storage Concepts, STaaS, SLAs & Storage Tiering',
      source: 'Unit 5.pdf · Module 1 (Slides 2–8) + Lecture 5 (SLA)',
      highYield: true,
      beginner:
        'Cloud storage pools physical drives across datacenters into elastic, API-driven storage delivered on demand (<strong>STaaS</strong>). Crucially, <strong>Durability</strong> (not losing your data) is different from <strong>Availability</strong> (the service being online right now), and providers offer <strong>Storage Tiers</strong> so you pay pennies for cold archives while keeping hot databases fast.',
      analogy:
        '<strong>Bank Vault vs. Desk Drawer (Storage Tiers):</strong> <strong>Hot/Standard</strong> is your desk drawer (instant access, highest cost/sq ft). <strong>Warm/IA</strong> is a nearby filing cabinet. <strong>Cold/Glacier</strong> is an off-site warehouse (hours to fetch, cheap rent). <strong>Deep Archive</strong> is a sealed underground vault (12–48 hours to retrieve, ultra-cheap). And <strong>Durability vs. Availability</strong>: a bank vault is 99.999999999% durable (your gold won\'t vanish), even if the bank lobby is closed on Sunday (availability).',
      definition:
        '<strong>Durability vs. Availability:</strong> <em>Durability</em> is the probability an object will not be lost or corrupted over time (e.g., <strong>99.999999999% - 11 nines</strong> via erasure coding &amp; bit-rot scrubbing); <em>Availability</em> is the percentage of time the storage endpoint responds to requests (e.g., 99.9% = ≤43.8 min downtime/month).',
      technical: `
        <h4>A. 5 Distinguishing Properties of Cloud Storage</h4>
        <ol>
          <li><strong>Elasticity &amp; Scalability:</strong> Dynamic expansion/shrinking without downtime.</li>
          <li><strong>Multi-Tenancy:</strong> Shared physical hardware with cryptographic &amp; logical isolation.</li>
          <li><strong>High Durability (11 Nines) vs. Availability:</strong> Erasure coding, geo-dispersion, automated bit-rot scrubbing.</li>
          <li><strong>Location Independence &amp; Geo-Replication:</strong> Decoupled from physical coordinates; replicated across AZs/regions.</li>
          <li><strong>Pay-As-You-Go OpEx Economics:</strong></li>
        </ol>
        <div class="formula-box">Total Cloud Storage Bill = Capacity Cost + API Transaction Cost (PUT/GET/LIST) + Network Egress Cost</div>
        <h4>B. Cloud Storage Tiering Architecture</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Tier</th><th>Latency</th><th>Pricing</th><th>Min Retention</th><th>Use Case</th></tr></thead>
          <tbody>
            <tr><td><strong>Hot / Standard</strong></td><td>Milliseconds</td><td>High storage, minimal retrieval fee</td><td>None</td><td>Active DBs, web assets, big data</td></tr>
            <tr><td><strong>Warm / Infrequent Access</strong></td><td>Milliseconds</td><td>Moderate storage, moderate access fee</td><td>30 days</td><td>DR, backups, monthly reports</td></tr>
            <tr><td><strong>Cold / Glacier</strong></td><td>Minutes to Hours</td><td>Low storage, higher retrieval fee</td><td>90 days</td><td>Long-term backups, compliance trails</td></tr>
            <tr><td><strong>Deep Archive</strong></td><td>12–48 Hours</td><td>Ultra-low storage, high retrieval penalty</td><td>180 days</td><td>Regulatory archives, tape replacement</td></tr>
          </tbody>
        </table></div>
        <h4>C. Service Level Agreements (SLA) - Unit 5 + Lecture 5</h4>
        <ul>
          <li><strong>Key Metrics:</strong> Uptime/Availability, Durability, Latency (TTFB), Throughput, RTO/RPO, MTTR, and <strong>Service Credits</strong> (future billing adjustments, not cash refunds, when SLAs are breached).</li>
          <li><strong>3 SLA Types (Lecture 5):</strong> <em>Customer-Based</em> (1 customer, multiple services), <em>Service-Based</em> (1 service, standard terms for all), <em>Multi-Level</em> (Corporate → Customer → Service levels).</li>
          <li><strong>SLA vs. QoS:</strong> QoS is the technical performance level achieved (latency, throughput); SLA is the formal legal contract promising QoS + penalties.</li>
        </ul>
      `,
      memoryTrick:
        '<strong>11 Nines = Durability, 3–4 Nines = Availability!</strong><br><strong>Tier Retention Ladder:</strong> Hot (<code>0</code>) → Warm (<code>30d</code>) → Cold (<code>90d</code>) → Deep Archive (<code>180d</code>).<br><strong>Bill Formula:</strong> <em>C-A-E</em> (Capacity + API transactions + Egress).',
      mistakes:
        'Using "Durability" and "Availability" interchangeably! A storage service can have 11-nines durability (data is intact) while experiencing a 1-hour API outage (availability drop). Also, minimum retention periods (30/90/180 days) still charge if you delete early.',
      exam: {
        twoMark:
          '<strong>Durability</strong> (e.g., 99.999999999% / 11 nines) measures data preservation against loss/corruption over time, whereas <strong>Availability</strong> (e.g., 99.9%) measures the uptime percentage when the storage API responds to requests.',
        fiveMark:
          'Explain the 4 Cloud Storage Tiers (Hot, Warm/IA, Cold/Glacier, Deep Archive) with latency, minimum retention (0/30/90/180 days), pricing trade-offs, and use cases, plus the Cloud Storage Bill formula.',
        tenMark:
          '1. Explain the 5 key properties of cloud storage and STaaS.<br>2. Detail Cloud Storage Tiering with the full 4-tier comparison table.<br>3. Explain Cloud SLAs (components: Service Description, Availability, Durability, TTFB Latency, Service Credits; types: Customer-Based, Service-Based, Multi-Level; SLA vs. QoS).',
        keywords: ['STaaS', '11 Nines Durability', 'Availability', 'Egress Cost', 'Hot/Warm/Cold/Deep Archive', '30/90/180-day Retention', 'Service Credits', 'Multi-Level SLA']
      },
      mcq: {
        question: 'Which cloud storage tier has a minimum 180-day billable lifecycle, 12 to 48 hours retrieval latency, and ultra-low storage cost for regulatory archives?',
        options: ['Hot / Standard', 'Warm / Infrequent Access', 'Cold / Glacier', 'Deep Archive'],
        correct: 3,
        explanation: 'Unit 5 Slide 8: Deep Archive targets regulatory archives and tape replacement with 12–48h retrieval and a 180-day minimum billable retention.'
      }
    },
    {
      id: 'u5-m2-paradigms',
      eli5: '<strong>Block Storage</strong> is a blank LEGO board where you build fast things directly (great for databases). <strong>File Storage</strong> is a shared folder with subfolders everyone in the house can open. <strong>Object Storage</strong> is a giant valet locker: you hand over a whole photo/video, get a ticket (Key), and can\'t edit half of it without replacing the whole file.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Block+Storage+vs+File+Storage+vs+Object+Storage+EBS+EFS+S3' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Block+vs+File+vs+Object+Storage+Cloud+Computing+in+Hindi' },
        { lang: 'Docs', label: 'AWS Storage Options', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html' }
      ],
      title: '2. Storage Paradigms: Block, File, and Object Storage',
      source: 'Unit 5.pdf · Module 2 (Slides 9–17)',
      highYield: true,
      beginner:
        'Cloud providers offer three fundamentally different ways to store data: <strong>Block Storage</strong> (raw virtual hard drives for OS and databases), <strong>File Storage</strong> (shared network folders mounted by multiple VMs), and <strong>Object Storage</strong> (web-accessible buckets for massive unstructured files via HTTP APIs).',
      analogy:
        '<strong>Parking Lot, Filing Cabinet &amp; Valet Garage:</strong><br>• <strong>Block Storage:</strong> A blank plot of land, super fast to build on, but you must format it with a filesystem first, and usually only one VM drives on it at a time.<br>• <strong>File Storage:</strong> A shared office filing cabinet (<code>/mnt/shared</code>) with folders and locks so 100 employees can edit documents simultaneously.<br>• <strong>Object Storage:</strong> A valet parking garage, you hand over your whole car (object + metadata) and get a claim ticket (Key). You can\'t change just one tire in the garage; to update it, you swap the whole car.',
      definition:
        '<strong>Object Storage:</strong> A flat-namespace storage architecture storing immutable units called Objects (<code>Key + Binary Data Payload + Extensible Metadata</code>) inside Buckets, accessed via RESTful HTTP/HTTPS APIs.',
      technical: `
        <div class="table-wrap"><table>
          <thead><tr><th>Dimension</th><th>Block Storage</th><th>File Storage</th><th>Object Storage</th></tr></thead>
          <tbody>
            <tr><td><strong>Organization</strong></td><td>Fixed raw blocks (512B–4KB) with addresses</td><td>Hierarchical folder tree (directories &amp; files)</td><td>Flat namespace of unique Keys in Buckets</td></tr>
            <tr><td><strong>Metadata</strong></td><td>None (block-level only)</td><td>Fixed POSIX (owner, permissions, timestamps)</td><td>Extensible custom key-value pairs (e.g., <code>x-amz-meta-*</code>)</td></tr>
            <tr><td><strong>Protocol</strong></td><td>SCSI, iSCSI, Fibre Channel, NVMe-oF</td><td>NFSv3/v4 (Linux), SMB (Windows)</td><td>RESTful HTTP/HTTPS (GET, PUT, DELETE, HEAD)</td></tr>
            <tr><td><strong>Client Mounting</strong></td><td>Raw block device (format ext4/XFS/NTFS)</td><td>Mounted network share (<code>mount -t nfs4</code>)</td><td>Not mounted; accessed via SDKs, CLI, HTTP</td></tr>
            <tr><td><strong>In-Place Updates</strong></td><td>Yes (byte/sector-level updates)</td><td>Yes (with file locking)</td><td><strong>No</strong> (immutable; requires full overwrite)</td></tr>
            <tr><td><strong>Scalability &amp; Latency</strong></td><td>Tens of TB/vol · Sub-ms to low ms</td><td>Petabytes · Low-moderate ms (degrades at millions of dirs)</td><td>Virtually infinite (Exabytes) · 50–250 ms TTFB</td></tr>
            <tr><td><strong>Cloud Examples</strong></td><td>AWS EBS, Azure Managed Disks, GCP Persistent Disk</td><td>AWS EFS, AWS FSx, Azure Files, GCP Filestore</td><td>Amazon S3, Google Cloud Storage, Azure Blob, Swift</td></tr>
            <tr><td><strong>Primary Use Cases</strong></td><td>OS boot drives, relational DBs, caches</td><td>CMS, dev shares, shared web roots</td><td>Media streaming, ML datasets, backups, static sites</td></tr>
          </tbody>
        </table></div>
      `,
      diagramId: 'diag-storage-paradigms',
      memoryTrick:
        '<strong>"B-F-O" Cheat Code:</strong><br>• <strong>B</strong>lock = <strong>B</strong>oot drives &amp; Data<strong>B</strong>ases (EBS, iSCSI, fastest, 1 VM).<br>• <strong>F</strong>ile = <strong>F</strong>olders &amp; <strong>F</strong>ile locking (EFS, NFS/SMB, multi-VM mount).<br>• <strong>O</strong>bject = <strong>O</strong>ver-the-web &amp; <strong>O</strong>verwrite-only (S3, REST, infinite scale).',
      mistakes:
        'Saying you can edit 10 bytes inside an Amazon S3 object in place (Object Storage is <strong>immutable</strong>, you must overwrite the entire object), or mounting S3 directly as an OS boot drive.',
      exam: {
        twoMark:
          '<strong>Block Storage</strong> stores raw fixed-size blocks for single-VM OS/databases (e.g., AWS EBS), <strong>File Storage</strong> provides shared POSIX directory trees over NFS/SMB (e.g., AWS EFS), and <strong>Object Storage</strong> stores immutable objects with rich metadata in flat buckets via HTTP REST APIs (e.g., Amazon S3).',
        fiveMark:
          'Compare Block, File, and Object storage across Data Organization, Metadata, Protocols, In-Place Updates, Latency, and Cloud Examples.',
        tenMark:
          'Explain the mechanism, OS view, characteristics, limitations, protocols, and cloud exemplars of Block, File, and Object storage, including the full 8-dimension Comparative Matrix and workload selection guide.',
        keywords: ['Block (iSCSI/FC/NVMe-oF)', 'File (POSIX/NFS/SMB)', 'Object (Flat Namespace/REST)', 'Immutability', 'EBS / EFS / S3', 'IOPS']
      },
      mcq: {
        question: 'Which storage paradigm does NOT support in-place byte-level updates and is accessed via RESTful HTTP/HTTPS APIs rather than OS filesystem mounting?',
        options: ['Block Storage', 'File Storage', 'Object Storage', 'SAN Storage'],
        correct: 2,
        explanation: 'Unit 5 Slides 14–16: Object storage (e.g., Amazon S3) uses a write-once/full-overwrite model with no in-place updates, accessed via REST APIs rather than OS mounting.'
      }
    },
    {
      id: 'u5-m3-dfs',
      diagramId: 'diag-dfs-hdfs-ceph',
      eli5: 'When a file is way too big for one hard drive, <strong>HDFS</strong> chops it into 128 MB chunks, saves 3 copies on different racks so nothing is lost, and sends the math problem straight to the computer holding the chunk. <strong>CephFS</strong> does this too, but without needing one single boss computer (NameNode) to remember every chunk.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=HDFS+Architecture+NameNode+DataNode+Replication+vs+CephFS+RADOS' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=HDFS+Architecture+NameNode+DataNode+CephFS+in+Hindi' },
        { lang: 'Docs', label: 'Apache HDFS Architecture', url: 'https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html' }
      ],
      title: '3. Distributed File Systems: HDFS and CephFS',
      source: 'Unit 5.pdf · Module 3 (Slides 18–36)',
      highYield: true,
      beginner:
        'When datasets grow to petabytes across hundreds of commodity servers, a single NAS fails. <strong>HDFS</strong> (Hadoop Distributed File System) solves big-data batch processing by moving compute tasks to where the data blocks already sit, while <strong>CephFS</strong> provides a true POSIX distributed filesystem without a central NameNode bottleneck.',
      analogy:
        '<strong>Library Index vs. Mathematical Shelf Formula:</strong> In <strong>HDFS</strong>, the NameNode is a master librarian holding the entire catalog in RAM, fast, but every lookup goes through them (and early versions were a Single Point of Failure). In <strong>CephFS</strong>, OSDs are autonomous workers and the <strong>CRUSH</strong> algorithm lets anyone calculate the exact disk without asking a central catalog.',
      definition:
        '<strong>Distributed File System (DFS):</strong> A filesystem storing data across multiple physically separate servers over a LAN/WAN while presenting a single unified directory tree.',
      technical: `
        <h4>A. HDFS (Hadoop Distributed File System)</h4>
        <ul>
          <li><strong>Design Premise:</strong> Inspired by Google GFS (2003); hardware failures are the norm. Reverses <code>Data Transfer Time = Dataset Size / Network Bandwidth</code> by scheduling compute (Spark/MapReduce) on the node holding the data (<strong>Data Locality</strong>).</li>
          <li><strong>NameNode (Master):</strong> Holds entire metadata tree &amp; block map in JVM Heap RAM. Modern clusters use <strong>Active/Standby NameNode</strong> via a shared edit journal to eliminate SPOF.</li>
          <li><strong>DataNodes (Workers):</strong> Store <strong>128 MB / 256 MB</strong> blocks on local ext4/xfs. Client streams bytes directly to/from DataNodes (bypassing NameNode). Heartbeat every <strong>3 seconds</strong>; marked Dead after <strong>10 minutes</strong>; full Block Report every <strong>6 hours</strong>.</li>
          <li><strong>Replication Factor = 3 (Rack-Aware):</strong> Replica 1 = local rack → Replica 2 = remote rack → Replica 3 = same remote rack (streaming pipeline: <code>Client → DN1 → DN2 → DN3</code>).</li>
          <li><strong>Design Assumptions:</strong> <strong>WORM</strong> (Write-Once, Read-Many; append-only) &amp; sequential streaming access.</li>
        </ul>
        <h4>B. CephFS (over Ceph RADOS)</h4>
        <ul>
          <li><strong>OSDs (Object Storage Daemons):</strong> 1 per physical drive; autonomous; modern <strong>BlueStore</strong> writes directly to raw disks (no ext4 double-journaling). Primary OSD replicates to secondary/tertiary OSDs.</li>
          <li><strong>MONs (Monitors):</strong> Small quorum (3 or 5) maintaining tiny topology maps (OSD, Monitor, PG, CRUSH Maps) via <strong>Paxos</strong> consensus.</li>
          <li><strong>MDS (Metadata Server Cluster):</strong> Serves POSIX directories/permissions for CephFS (never sits in data path); supports <strong>multiple Active MDS</strong> with dynamic subtree partitioning.</li>
          <li><strong>CRUSH Algorithm:</strong> <code>Target OSDs = CRUSH(ObjectID, ClusterMap, PlacementRules)</code>.</li>
        </ul>
        <h4>C. HDFS vs. CephFS</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Feature</th><th>HDFS</th><th>CephFS</th></tr></thead>
          <tbody>
            <tr><td><strong>POSIX &amp; Random Writes</strong></td><td>No (Hadoop CLI/API; append-only WORM)</td><td>Yes (Standard POSIX mount; full random writes)</td></tr>
            <tr><td><strong>Metadata Management</strong></td><td>Centralized in NameNode RAM</td><td>Distributed dynamic subtree partitioning across MDS</td></tr>
            <tr><td><strong>Placement Mechanism</strong></td><td>NameNode block allocation tables</td><td>CRUSH algorithm (deterministic hashing)</td></tr>
            <tr><td><strong>Primary Workload</strong></td><td>Batch big-data pipelines (Spark, Hadoop)</td><td>General enterprise storage, OpenStack VMs, shared dirs</td></tr>
          </tbody>
        </table></div>
      `,
      memoryTrick:
        '<strong>HDFS Timers "3 – 10 – 6":</strong> <strong>3s</strong> heartbeat, <strong>10m</strong> dead timeout, <strong>6h</strong> block report; <strong>128 MB</strong> block; <strong>3×</strong> rack-aware replication; <strong>WORM</strong>.<br><strong>Ceph Trio:</strong> <strong>OSD</strong> (BlueStore raw disk), <strong>MON</strong> (Paxos quorum maps), <strong>MDS</strong> (POSIX metadata only).',
      mistakes:
        'Saying HDFS NameNode transfers the file data (false, NameNode only sends block locations; the client streams bytes directly to/from DataNodes) or claiming CephFS has a single active metadata bottleneck like HDFS.',
      exam: {
        twoMark:
          '<strong>HDFS</strong> achieves fault tolerance using a default <strong>Replication Factor of 3</strong> (1 local-rack + 2 remote-rack replicas) and detects failed DataNodes via <strong>3-second heartbeats</strong> (marked dead after 10 minutes).',
        fiveMark:
          'Explain the roles of HDFS NameNode (Active/Standby), DataNodes (3s/10m/6h), 128 MB blocks, 3-replica rack-aware pipelining, and WORM.',
        tenMark:
          'Compare HDFS and CephFS architectures in full: HDFS (data locality, Active/Standby NameNode, DataNode heartbeats/block reports, 128MB blocks, rack-aware replication, WORM) vs. CephFS (RADOS, autonomous BlueStore OSDs, Paxos MONs, multi-active MDS, CRUSH algorithm), plus the 5-row comparison matrix.',
        keywords: ['HDFS', 'Data Locality', 'NameNode (Active/Standby)', 'DataNode (3s/10m/6h)', 'WORM', 'CephFS', 'BlueStore OSD', 'Paxos MON', 'MDS', 'CRUSH']
      }
    },
    {
      id: 'u5-m4-object-storage',
      diagramId: 'diag-object-arch',
      eli5: '<strong>Amazon S3</strong> is like an endless magic bucket on the Internet where you drop files with name tags. If a file is huge (over 100 MB), <strong>Multipart Upload</strong> chops it into smaller pieces and sends them all at the same time so it finishes fast.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Amazon+S3+Architecture+Multipart+Upload+OpenStack+Swift+Ceph+RGW' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Amazon+S3+Object+Storage+OpenStack+Swift+Architecture+in+Hindi' },
        { lang: 'Docs', label: 'Amazon S3 User Guide', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html' }
      ],
      title: '4. Cloud Object Storage Architectures (Amazon S3, OpenStack Swift & Ceph RGW)',
      source: 'Unit 5.pdf · Module 4 (Slides 37–50)',
      highYield: false,
      beginner:
        'Modern cloud object stores scale to exabytes without directory trees. <strong>Amazon S3</strong> is the industry standard (buckets, keys, strong read-after-write consistency, multipart upload), <strong>OpenStack Swift</strong> is an open-source distributed store using a consistent-hashing Ring, and <strong>Ceph RADOS Gateway (RGW)</strong> speaks both S3 and Swift APIs on top of Ceph.',
      analogy:
        '<strong>Universal Adapter (Ceph RGW):</strong> If your app was written for Amazon S3 or OpenStack Swift, Ceph RGW acts as a dual-plug travel adapter, just point your AWS SDK endpoint URL to your private Ceph cluster and everything works without rewriting code.',
      definition:
        '<strong>Strong Read-After-Write Consistency (Amazon S3):</strong> Since late 2020, any <code>PUT</code> (new or overwrite) or <code>DELETE</code> in S3 is immediately visible to subsequent <code>GET</code> or <code>LIST</code> requests across all regions.',
      technical: `
        <h4>A. Amazon S3 Key Concepts</h4>
        <ul>
          <li><strong>Buckets &amp; Keys:</strong> Global unique bucket namespace; flat key storage where <code>/</code> (e.g., <code>logs/2026/srv1.log</code>) is only a visual prefix delimiter.</li>
          <li><strong>Strong Read-After-Write Consistency:</strong> Immediate consistency for PUT and DELETE (replaced older eventual consistency in 2020).</li>
          <li><strong>Multipart Upload:</strong> Recommended for objects <strong>&gt;100 MB</strong>, mandatory for <strong>&gt;5 GB</strong>. Splits into 5 MB–5 GB parts uploaded in parallel and reassembled atomically.</li>
          <li><strong>Lifecycle Management:</strong> Automated transitions, e.g.: <code>Standard → 30d → Infrequent Access → 90d → Glacier → 365d → Expire/Delete</code>.</li>
        </ul>
        <h4>B. OpenStack Swift Architecture</h4>
        <ul>
          <li><strong>Proxy Server:</strong> Only external-facing component; validates Keystone auth tokens, looks up partitions in The Ring, routes requests.</li>
          <li><strong>The Ring:</strong> Maps entity names (accounts, containers, objects) to physical disk locations.</li>
          <li><strong>Storage Servers:</strong> <em>Account Server</em> (SQLite container lists), <em>Container Server</em> (SQLite object lists), <em>Object Server</em> (raw files on XFS + metadata in POSIX <code>xattr</code>).</li>
        </ul>
        <h4>C. Ceph Object Storage (RADOS Gateway / RGW)</h4>
        <ul>
          <li>HTTP REST front door built on <code>librados</code> (translating HTTP PUT/GET into native <code>ioctx.write()</code>/<code>read()</code> socket calls to OSDs).</li>
          <li><strong>Dual API Compatibility:</strong> Drop-in S3 &amp; Swift compatibility (works with AWS <code>boto3</code> / JS SDK by changing endpoint URL).</li>
          <li><strong>Multi-Site Active-Active Zone Groups:</strong> Simultaneous read/write at multiple datacenters with asynchronous sync logs and instant DR failover.</li>
        </ul>
      `,
      memoryTrick:
        '<strong>S3 Thresholds:</strong> <code>&gt;100 MB</code> = Should Multipart | <code>&gt;5 GB</code> = Must Multipart | <code>11 nines</code> durability.<br><strong>Swift 3 Servers:</strong> <em>Account (SQLite) → Container (SQLite) → Object (XFS + xattr)</em>.',
      mistakes:
        'Claiming Amazon S3 still has eventual consistency for overwrites/deletes (it switched to <strong>Strong Read-After-Write Consistency</strong> in late 2020) or thinking S3 buckets actually create nested OS folders.',
      exam: {
        twoMark:
          '<strong>Amazon S3 Multipart Upload</strong> (recommended &gt;100 MB, mandatory &gt;5 GB) splits large files into 5 MB–5 GB parts uploaded concurrently in parallel and reassembled atomically.',
        fiveMark:
          'Explain OpenStack Swift\'s 3-tier architecture (Proxy Server, The Ring, Account/Container/Object Servers) and how Ceph RGW achieves dual S3/Swift API compatibility via <code>librados</code>.',
        tenMark:
          'Detail the architectures of Amazon S3 (buckets, prefixes, strong consistency, multipart upload, lifecycle rules), OpenStack Swift (Proxy, Ring, SQLite/XFS storage servers), and Ceph RGW (<code>librados</code>, dual API compatibility, active-active multi-site replication).',
        keywords: ['Amazon S3', 'Strong Read-After-Write Consistency', 'Multipart Upload (>5 GB)', 'OpenStack Swift', 'The Ring', 'Ceph RGW', 'librados', 'Active-Active Zone Groups']
      }
    },
    {
      id: 'u5-m5-iam',
      eli5: 'At a school gate, showing your ID card is <strong>Authentication (AuthN)</strong> - if it\'s fake, you get a <code>401</code> stop sign. Checking if you\'re allowed inside the principal\'s office is <strong>Authorization (AuthZ)</strong> - if not allowed, you get a <code>403</code> stop sign. And a \'Do Not Enter\' sign (<strong>Explicit Deny</strong>) ALWAYS beats a \'Welcome\' pass.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Cloud+IAM+Authentication+vs+Authorization+RBAC+ABAC+Explicit+Deny+Implicit+Deny' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=IAM+in+Cloud+Computing+Authentication+Authorization+RBAC+ABAC+in+Hindi' },
        { lang: 'Docs', label: 'AWS IAM Policy Evaluation', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html' }
      ],
      title: '5. Identity and Access Management (IAM): AuthN, AuthZ & Policy Evaluation',
      source: 'Unit 5.pdf · Module 5 (Slides 51–60) + Lecture 6 (Cloud Security)',
      highYield: true,
      beginner:
        'In the cloud, there is no single office firewall protecting everything, cloud APIs sit on the public Internet. Therefore, <strong>Identity is the new security perimeter</strong>. IAM answers two sequential questions: <strong>Authentication (AuthN)</strong> = <em>"Who are you?"</em> and <strong>Authorization (AuthZ)</strong> = <em>"What are you allowed to do?"</em>.',
      analogy:
        '<strong>Airport Security &amp; Boarding Pass:</strong> Showing your passport and biometric scan at the gate is <strong>Authentication (AuthN)</strong>, if invalid, you are turned away immediately (<code>HTTP 401 Unauthorized</code>). Checking your boarding pass to see if you\'re allowed into Economy or the Pilot Cockpit is <strong>Authorization (AuthZ)</strong>, if not allowed, access is blocked (<code>HTTP 403 Forbidden</code>).',
      definition:
        '<strong>IAM Policy Evaluation Rule:</strong> Cloud IAM starts with an <strong>Implicit Deny</strong> (if nothing allows it, it\'s denied). An <strong>Allow</strong> permits the action, unless an <strong>Explicit Deny</strong> exists, an Explicit Deny <em>always overrides</em> any Allow.',
      technical: `
        <h4>A. Control Plane vs. Data Plane</h4>
        <ul>
          <li><strong>Control Plane:</strong> Management API/CLI/console calls to create/modify/delete resources (launching VMs, editing firewalls, attaching IAM policies).</li>
          <li><strong>Data Plane:</strong> Runtime traffic &amp; data operations (serving web requests, reading/writing DB rows).</li>
        </ul>
        <h4>B. Authentication (AuthN - "Who are you?")</h4>
        <ol>
          <li><strong>Username / Password:</strong> Knowledge factor ("something you know") - weak alone (phishing/leaks).</li>
          <li><strong>Hardware MFA Keys:</strong> Possession factor ("something you have") - blocks stolen-password attacks.</li>
          <li><strong>X.509 Certificates:</strong> PKI digital certificates cryptographically binding a public key to an identity.</li>
          <li><strong>OIDC JSON Web Tokens (JWTs):</strong> OpenID Connect (built on OAuth 2.0) issues signed JWTs with subject, issuer, and expiration claims.</li>
        </ol>
        <h4>C. Authorization (AuthZ - "What are you allowed to do?")</h4>
        <ul>
          <li><strong>RBAC (Role-Based Access Control):</strong> Permissions assigned to Roles (Viewer, Editor, Admin); Roles assigned to Users.</li>
          <li><strong>ABAC (Attribute-Based Access Control):</strong> Decisions evaluate attributes of <em>User + Resource + Environment</em> (e.g., department tag, time of day, IP).</li>
          <li><strong>Principle of Least Privilege (PoLP - Lecture 6):</strong> Grant only the minimum permissions needed to minimize blast radius if compromised.</li>
          <li><strong>AAA (Lecture 6):</strong> AuthN (who are you?) + AuthZ (what can you do?) + <strong>Accounting/Auditing</strong> (logs of what you did).</li>
        </ul>
        <div class="formula-box">Request Flow: Credentials → AuthN Fails? → HTTP 401 Unauthorized | AuthN OK → AuthZ: Explicit Deny? → HTTP 403 | Explicit Allow? → Execute | Else Implicit Deny → HTTP 403</div>
      `,
      diagramId: 'diag-iam-flow',
      memoryTrick:
        '<strong>"401 = Who? | 403 = No!"</strong><br>• <code>HTTP 401</code> = AuthN failed (unknown identity).<br>• <code>HTTP 403</code> = AuthZ failed (known identity, forbidden by Explicit or Implicit Deny).<br>• <strong>Rule of Thumb:</strong> <em>Explicit Deny &gt; Explicit Allow &gt; Implicit Deny</em>.',
      mistakes:
        'Confusing HTTP 401 (Authentication failure) with HTTP 403 (Authorization failure), or thinking an Allow policy overrides a Deny policy (<strong>Explicit Deny ALWAYS wins</strong>).',
      exam: {
        twoMark:
          '<strong>Implicit Deny</strong> means cloud IAM denies any action by default unless an explicit Allow policy matches, while <strong>Explicit Deny</strong> is a rule specifically prohibiting an action that always overrides any Allow rule.',
        fiveMark:
          'Distinguish Authentication (4 mechanisms: Password, Hardware MFA, X.509, OIDC JWT) from Authorization (RBAC vs. ABAC, Principle of Least Privilege) and trace the 4-step API request evaluation flow (HTTP 401 vs. 403).',
        tenMark:
          'Explain why IAM is the fundamental control-plane security pillar (Identity as perimeter, Blast-radius control, Control vs. Data plane), detail AuthN mechanisms (MFA factors, X.509, OIDC JWT), compare RBAC vs. ABAC, and trace the complete IAM Policy Evaluation algorithm with a university exam-record Explicit Deny example.',
        keywords: ['Control Plane vs Data Plane', 'AuthN (401)', 'AuthZ (403)', 'OIDC JWT', 'RBAC vs ABAC', 'Explicit Deny > Allow', 'Implicit Deny', 'Least Privilege']
      },
      mcq: {
        question: 'A faculty member has an Editor role allowing grade edits, but a university policy explicitly prohibits modifying grades after final results are published. What happens when they attempt an edit after publication?',
        options: [
          'Allowed, because RBAC Editor role takes precedence',
          'Denied with HTTP 401 Unauthorized',
          'Denied with HTTP 403 Forbidden, because Explicit Deny overrides Allow',
          'Allowed only if MFA is verified'
        ],
        correct: 2,
        explanation: 'Unit 5 Slides 59–60: In IAM policy evaluation, an Explicit Deny always overrides an Allow rule, returning HTTP 403 Forbidden.'
      }
    },
    {
      id: 'u5-m6-crypto-network',
      diagramId: 'diag-crypto-nacl',
      eli5: 'To stop spies from reading your secrets on the Internet, <strong>TLS</strong> locks your browser messages, <strong>IPSec VPN</strong> builds a secret underground tunnel between offices, and <strong>MACsec</strong> locks private fiber wires. Inside your cloud house, <strong>Security Groups</strong> are smart guards who remember who left, while <strong>NACLs</strong> check IDs both ways at the gate.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=TLS+vs+IPSec+VPN+vs+MACsec+Security+Groups+vs+Network+ACLs+AWS+VPC' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Cloud+Security+Encryption+TLS+IPSec+Security+Groups+vs+NACL+in+Hindi' },
        { lang: 'Docs', label: 'AWS VPC Security Groups vs NACLs', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html' }
      ],
      title: '6. Cloud Security Mechanisms: Encryption (TLS, IPSec, MACsec) & Network Isolation (SG vs NACL)',
      source: 'Unit 5.pdf · Module 6 (Slides 61–68) + Lecture 6 (Cloud Security)',
      highYield: true,
      beginner:
        'To protect cloud data while it travels over networks (<strong>Encryption In-Transit</strong>), cloud architectures use three layered protocols depending on where traffic flows: <strong>TLS</strong> for apps/APIs, <strong>IPSec VPN</strong> for site-to-site internet tunnels, and <strong>MACsec</strong> for dedicated private fiber links. Inside a VPC, <strong>Security Groups</strong> and <strong>Network ACLs</strong> act as virtual firewalls.',
      analogy:
        '<strong>Bouncer vs. Security Checkpoint (SG vs. NACL):</strong> A <strong>Security Group</strong> is a smart VIP bouncer at an apartment door, they remember who walked out, so when that person returns, they let them back in automatically (<strong>Stateful</strong>). A <strong>Network ACL</strong> is a strict airport checkpoint at the neighborhood gate, it checks your papers going out AND checks them again coming back in (<strong>Stateless</strong>), reading rules strictly top-to-bottom.',
      definition:
        '<strong>Data Security Lifecycle (Lecture 6):</strong> <code>Data Security = Data at Rest + Data in Transit + Data in Use</code>. Encryption in-transit mitigates passive <em>Eavesdropping</em> and active <em>Man-in-the-Middle (MITM)</em> attacks.',
      technical: `
        <h4>A. Encryption In-Transit: TLS vs. IPSec vs. MACsec</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Technology</th><th>OSI Layer</th><th>What It Protects</th><th>Typical Cloud Use Case</th></tr></thead>
          <tbody>
            <tr><td><strong>TLS 1.2 / 1.3</strong></td><td>Transport / App (L4/L7)</td><td>Individual app sessions (HTTPS, APIs, mTLS)</td><td>Load balancers (ALB), API Gateways, web tiers (forward secrecy)</td></tr>
            <tr><td><strong>IPSec VPN (ESP)</strong></td><td>Network (L3)</td><td>Entire IP packets inside encrypted tunnel</td><td>Site-to-site tunnels over public internet (On-Prem ↔ Cloud VPC)</td></tr>
            <tr><td><strong>MACsec (802.1AE)</strong></td><td>Data Link (L2)</td><td>Ethernet frames hop-by-hop on physical link</td><td>Dedicated private fiber (e.g., AWS Direct Connect) at line rate</td></tr>
          </tbody>
        </table></div>
        <h4>B. Network Isolation: Security Groups vs. Network ACLs</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Feature</th><th>Security Groups (SG)</th><th>Network ACLs (NACL)</th></tr></thead>
          <tbody>
            <tr><td><strong>Operating Layer</strong></td><td>Virtual Network Interface (ENI / Instance level)</td><td>Subnet boundary level</td></tr>
            <tr><td><strong>State Tracking</strong></td><td><strong>Stateful</strong> (return traffic auto-allowed)</td><td><strong>Stateless</strong> (return traffic must be explicitly allowed)</td></tr>
            <tr><td><strong>Rule Types</strong></td><td>Allow rules only (rest implicitly denied)</td><td>Explicit Allow AND Deny rules</td></tr>
            <tr><td><strong>Evaluation Order</strong></td><td>All rules evaluated collectively</td><td>Strict sequential numerical order (top-down)</td></tr>
          </tbody>
        </table></div>
        <p><strong>Lecture 6 Security Context:</strong> Built on the <strong>CIA Triad</strong> (Confidentiality, Integrity, Availability), <strong>DevSecOps</strong> (<code>Development + Security + Operations</code>), multi-tier network segmentation (Internet → Web → App → DB), and API rate-limiting/input validation.</p>
      `,
      memoryTrick:
        '<strong>OSI Encryption Ladder:</strong> <code>MACsec = L2</code> (fiber) → <code>IPSec = L3</code> (VPN) → <code>TLS = L4/L7</code> (HTTPS).<br><strong>SG vs NACL:</strong> <strong>S</strong>ecurity Group = <strong>S</strong>tateful + Allow-only + Instance; <strong>N</strong>ACL = <strong>N</strong>ot stateful (Stateless) + Allow/<strong>D</strong>eny + Subnet.',
      mistakes:
        'Trying to add an explicit "Block IP" Deny rule to an AWS Security Group (Security Groups only support <em>Allow</em> rules; use a <strong>Network ACL</strong> for explicit Deny rules!).',
      exam: {
        twoMark:
          '<strong>Security Groups</strong> are <em>stateful</em> instance-level firewalls supporting Allow-only rules evaluated collectively, whereas <strong>Network ACLs</strong> are <em>stateless</em> subnet-level firewalls supporting both Allow and Deny rules evaluated top-down in numerical order.',
        fiveMark:
          'Compare TLS 1.2/1.3, IPSec VPN, and MACsec (802.1AE) across OSI Layer, protection scope, threats mitigated (Eavesdropping &amp; MITM), and cloud use cases.',
        tenMark:
          '1. Explain Encryption In-Transit vs. At-Rest vs. In-Use and threats mitigated (Eavesdropping, MITM).<br>2. Compare TLS 1.2/1.3, IPSec VPN (ESP), and MACsec (IEEE 802.1AE) with table.<br>3. Compare Security Groups vs. Network ACLs across all 4 dimensions plus a 3-tier segmented VPC example (Web → App → DB).',
        keywords: ['TLS 1.2/1.3', 'IPSec VPN (L3)', 'MACsec 802.1AE (L2)', 'MITM', 'Security Groups (Stateful)', 'Network ACLs (Stateless)', 'CIA Triad', 'DevSecOps']
      },
      mcq: {
        question: 'If you need to explicitly block traffic from a specific malicious IP range at the subnet boundary, which VPC control should you use?',
        options: [
          'Security Group, because it supports explicit Deny rules',
          'Network ACL (NACL), because it supports explicit Allow and Deny rules evaluated numerically',
          'MACsec, because it filters Layer 3 IP ranges',
          'OIDC JWT, because it blocks subnet packets'
        ],
        correct: 1,
        explanation: 'Unit 5 Slide 68: Security Groups only support Allow rules; Network ACLs operate at the subnet boundary and support explicit Allow and Deny rules.'
      }
    },
    {
      id: 'u5-m7-governance',
      diagramId: 'diag-shared-resp',
      eli5: 'Renting a cloud computer is like renting an apartment: the landlord locks the building doors and fixes the roof (<strong>Provider</strong>), while YOU must lock your own door and protect your diary inside (<strong>Customer</strong>). And privacy tricks like <strong>Masking</strong> hide credit card numbers with stars (<code>****</code>).',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Cloud+Shared+Responsibility+Model+GDPR+HIPAA+Data+Masking+Tokenization+Differential+Privacy' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Shared+Responsibility+Model+Cloud+Security+GDPR+HIPAA+in+Hindi' },
        { lang: 'Docs', label: 'AWS Shared Responsibility Model', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' }
      ],
      title: '7. Shared Responsibility Model, Privacy Regulations & Privacy Preservation',
      source: 'Unit 5.pdf · Module 7 (Slides 69–72)',
      highYield: true,
      beginner:
        'A common myth is that moving to the cloud makes security 100% the provider\'s problem. In reality, security is a <strong>Shared Responsibility</strong>: the provider secures the cloud itself ("Security <em>of</em> the Cloud"), while the customer secures what they put in it ("Security <em>in</em> the Cloud"), plus compliance with privacy laws like GDPR and HIPAA.',
      analogy:
        '<strong>Masking vs. Tokenization vs. Differential Privacy:</strong><br>• <strong>Data Masking:</strong> Printing <code>**** **** **** 1234</code> on a receipt, hides digits permanently for display.<br>• <strong>Tokenization:</strong> Exchanging casino chips (tokens) for cash, the chip is useless to a thief unless they break into the secure Token Vault.<br>• <strong>Differential Privacy:</strong> Publishing a class average score with tiny random +/- adjustments so you get accurate statistics without anyone deducing a single student\'s exact grade.',
      definition:
        '<strong>Cloud Shared Responsibility Model:</strong> A security framework dividing duties between the CSP (physical datacenters, hypervisor, host infrastructure) and Customer (data, IAM, and OS/apps depending on IaaS/PaaS/SaaS).',
      technical: `
        <h4>A. Shared Responsibility by Service Model</h4>
        <ul>
          <li><strong>IaaS (e.g., AWS EC2):</strong> Customer manages OS patching, firewalls, network routing, software stacks, and data.</li>
          <li><strong>PaaS (e.g., Elastic Beanstalk, Heroku):</strong> CSP handles OS patches &amp; hardware; customer manages application code &amp; data.</li>
          <li><strong>SaaS (e.g., M365, Salesforce):</strong> CSP manages almost the entire stack; customer is solely responsible for identity, access, and data governance.</li>
        </ul>
        <h4>B. Privacy Regulations &amp; Data Sovereignty</h4>
        <ul>
          <li><strong>GDPR (General Data Protection Regulation):</strong> EU law granting citizens personal data rights including the <strong>Right to be Forgotten</strong> and strict rules against unauthorized cross-border transfers.</li>
          <li><strong>HIPAA:</strong> US law protecting Protected Health Information (PHI), requiring encryption, audit logs, and Business Associate Agreements (BAAs).</li>
          <li><strong>Data Sovereignty &amp; Residency:</strong> Laws mandating that data generated within a country must remain physically stored within its borders.</li>
        </ul>
        <h4>C. 3 Privacy Preservation Techniques</h4>
        <ol>
          <li><strong>Data Masking (Obfuscation):</strong> Replaces sensitive characters with fixed markers (e.g., <code>**** **** **** 1234</code>).</li>
          <li><strong>Tokenization:</strong> Replaces sensitive data with a non-sensitive token mapped back only via a secure, audited token vault.</li>
          <li><strong>Differential Privacy:</strong> Adds mathematically calibrated statistical noise to datasets so individual records cannot be reverse-engineered while aggregate queries stay accurate.</li>
        </ol>
      `,
      memoryTrick:
        '<strong>"M-T-D" Privacy Trio:</strong> <strong>M</strong>asking (stars <code>****</code>), <strong>T</strong>okenization (vault swap), <strong>D</strong>ifferential Privacy (mathematical noise for analytics).',
      mistakes:
        'Thinking the cloud provider handles OS patching in IaaS (the <em>customer</em> must patch EC2/VM operating systems) or confusing Tokenization (reversible via vault) with one-way Data Masking.',
      exam: {
        twoMark:
          'Under the <strong>Shared Responsibility Model</strong>, the CSP secures underlying physical/hypervisor infrastructure, while customer duties shrink from OS+apps+data in <strong>IaaS</strong>, to code+data in <strong>PaaS</strong>, to identity+data governance in <strong>SaaS</strong>.',
        fiveMark:
          'Explain GDPR, HIPAA, and Data Sovereignty, and distinguish the 3 privacy preservation techniques: Data Masking, Tokenization, and Differential Privacy.',
        tenMark:
          'Explain the Cloud Shared Responsibility Model across IaaS, PaaS, and SaaS with concrete examples; detail GDPR (Right to be Forgotten), HIPAA (PHI/BAA), and Data Sovereignty; and compare Data Masking, Tokenization, and Differential Privacy.',
        keywords: ['Shared Responsibility Model', 'GDPR (Right to be Forgotten)', 'HIPAA (PHI/BAA)', 'Data Sovereignty', 'Data Masking', 'Tokenization', 'Differential Privacy']
      }
    },
    {
      id: 'u5-m8-dr',
      eli5: 'If a storm knocks out your computer at 2:00 PM: <strong>RPO</strong> asks \'How many minutes of homework did I lose since my last save?\' and <strong>RTO</strong> asks \'How many minutes until my computer turns back on?\' Keeping a ready spare copy (Warm Standby) is super fast, just more expensive.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Disaster+Recovery+RPO+vs+RTO+Backup+Restore+Pilot+Light+Warm+Standby+Active+Active' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Disaster+Recovery+in+Cloud+RPO+vs+RTO+Pilot+Light+Warm+Standby+in+Hindi' },
        { lang: 'Docs', label: 'AWS Disaster Recovery Whitepaper', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html' }
      ],
      title: '8. Backup & Disaster Recovery (RPO, RTO & DR Strategies)',
      source: 'Unit 5.pdf · Module 8 (Slides 73–76)',
      highYield: true,
      beginner:
        'Hardware fails, ransomware strikes, and engineers make mistakes. Cloud Disaster Recovery (DR) prepares systems to bounce back, measured by two golden numbers: <strong>RPO</strong> (how much data loss you can stomach) and <strong>RTO</strong> (how long your service can stay offline). Faster recovery costs more money.',
      analogy:
        '<strong>RPO vs. RTO Timeline:</strong> Imagine a power outage hits at <strong>2:00 PM</strong>.<br>• <strong>RPO (Point in time - backwards):</strong> "How far back is my last saved backup?" If your last backup was 1:00 PM, RPO = 1 hour of lost work.<br>• <strong>RTO (Time to recover - forwards):</strong> "How many minutes until the lights come back on?" If restored by 2:15 PM, RTO = 15 minutes.',
      definition:
        '<strong>RPO (Recovery Point Objective):</strong> Maximum acceptable data loss measured in time backwards from the disaster. <strong>RTO (Recovery Time Objective):</strong> Maximum acceptable downtime duration before service must be restored.',
      technical: `
        <h4>The Spectrum of Disaster Recovery Strategies (Slide 76)</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Strategy</th><th>Description</th><th>Typical RTO</th><th>Typical RPO</th><th>Cost</th></tr></thead>
          <tbody>
            <tr><td><strong>Backup &amp; Restore</strong></td><td>Snapshots stored in cloud object storage (e.g., S3)</td><td>Tens of hours</td><td>Hours to Days</td><td>$ (Lowest)</td></tr>
            <tr><td><strong>Pilot Light</strong></td><td>Core database replicated continuously to secondary region; compute spun up on failover</td><td>Tens of minutes to Hours</td><td>Minutes</td><td>$$</td></tr>
            <tr><td><strong>Warm Standby</strong></td><td>Complete, scaled-down version of app runs continuously in secondary region</td><td>Single-digit minutes</td><td>Seconds</td><td>$$$</td></tr>
            <tr><td><strong>Active-Active Multi-Region</strong></td><td>Fully provisioned clusters run simultaneously in 2+ regions</td><td>Near zero (seconds)</td><td>Near zero</td><td>$$$$ (Highest)</td></tr>
          </tbody>
        </table></div>
      `,
      diagramId: 'diag-rpo-rto',
      memoryTrick:
        '<strong>"P = Past (Data), T = Time (Downtime)":</strong> R<strong>P</strong>O looks into the <strong>P</strong>ast (how much data lost). R<strong>T</strong>O looks at recovery <strong>T</strong>ime.<br><strong>DR Cost Ladder:</strong> <em>Backup ($) → Pilot Light ($$) → Warm Standby ($$$) → Active-Active ($$$$)</em>.',
      mistakes:
        'Swapping RPO and RTO definitions! Always remember: <strong>RPO = Data loss</strong> (backwards from disaster), <strong>RTO = Downtime</strong> (forwards until service returns).',
      exam: {
        twoMark:
          '<strong>RPO</strong> (Recovery Point Objective) is the maximum acceptable data loss measured backwards in time from a disaster, while <strong>RTO</strong> (Recovery Time Objective) is the maximum acceptable downtime before service restoration.',
        fiveMark:
          'Define RPO and RTO with an example, and compare the 4 DR strategies (Backup &amp; Restore, Pilot Light, Warm Standby, Active-Active) on RTO, RPO, and cost.',
        tenMark:
          'Explain the 4 threats requiring Cloud DR (hardware failure, natural disaster, ransomware, human error), define RPO and RTO on a timeline diagram, and present the complete 4-strategy DR Spectrum with architectural descriptions, RTO/RPO targets, and cost trade-offs.',
        keywords: ['RPO', 'RTO', 'Backup & Restore', 'Pilot Light', 'Warm Standby', 'Active-Active Multi-Region']
      },
      mcq: {
        question: 'A bank requires that during a regional outage, a scaled-down version of its full application stack is already running in a secondary region so failover takes only single-digit minutes with seconds of RPO. Which DR strategy is this?',
        options: ['Backup & Restore', 'Pilot Light', 'Warm Standby', 'Cold Archive'],
        correct: 2,
        explanation: 'Unit 5 Slide 76: Warm Standby keeps a complete, scaled-down application running continuously in a secondary region for single-digit minute RTO and seconds of RPO.'
      }
    },
    {
      id: 'u5-m9-finops',
      diagramId: 'diag-finops-obs',
      eli5: '<strong>Observability</strong> is having a speedometer (Metrics), a flight diary (Logs), and a GPS trip map (Traces) for your cloud app. And <strong>FinOps</strong> is turning off unused lights (Zombie EBS drives) and buying 1-year passes (Reserved, 72% off) or last-minute empty seats (Spot, 90% off) to save money.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Cloud+Observability+Metrics+Logs+Traces+FinOps+Reserved+vs+Spot+Instances' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Cloud+Monitoring+Observability+FinOps+Cost+Optimization+in+Hindi' },
        { lang: 'Docs', label: 'FinOps Foundation Framework', url: 'https://www.finops.org/framework/' }
      ],
      title: '9. Cloud Observability, Auto-Scaling & FinOps Cost Optimization',
      source: 'Unit 5.pdf · Module 9 (Slides 77–82)',
      highYield: true,
      beginner:
        'Running in the cloud means keeping systems healthy <em>and</em> keeping bills under control. <strong>Observability</strong> goes beyond basic monitoring using 3 pillars (Metrics, Logs, Traces), <strong>Auto-Scaling</strong> matches capacity to demand, and <strong>FinOps</strong> aligns engineering and finance to eliminate wasted cloud spend.',
      analogy:
        '<strong>Car Dashboard, Black Box &amp; Trip Replay (3 Pillars):</strong> <strong>Metrics</strong> are the speedometer &amp; fuel gauge (alerts when too high). <strong>Logs</strong> are the event diary ("engine overheated at 14:02"). <strong>Distributed Traces</strong> are a GPS replay showing every stop a single user request made across 10 microservices.',
      definition:
        '<strong>FinOps (Financial Operations):</strong> A cultural and operational practice uniting engineering, finance, and operations to establish financial accountability and optimize cloud spend.',
      technical: `
        <h4>A. The Three Pillars of Observability</h4>
        <ul>
          <li><strong>Metrics:</strong> Numeric time-series for dashboards &amp; threshold alerts (AWS CloudWatch, Prometheus).</li>
          <li><strong>Logs:</strong> Timestamped event records for root-cause debugging &amp; audits (CloudWatch Logs, Elasticsearch/OpenSearch, Grafana Loki).</li>
          <li><strong>Distributed Traces:</strong> End-to-end request tracking across microservice cascades (AWS X-Ray, Jaeger, OpenTelemetry).</li>
        </ul>
        <h4>B. 4 Auto-Scaling Mechanisms</h4>
        <ol>
          <li><strong>Reactive (Threshold-Based):</strong> e.g., <code>IF Avg CPU &gt; 75% for 3 min THEN Add 2 instances</code>.</li>
          <li><strong>Predictive / ML Scaling:</strong> Forecasts demand spikes from historical traffic patterns.</li>
          <li><strong>Scheduled Scaling:</strong> Pre-set for known cyclical events (e.g., Friday 4 PM traffic).</li>
          <li><strong>Kubernetes HPA:</strong> Scales Pod replicas from CPU/memory or custom Prometheus metrics.</li>
        </ol>
        <h4>C. Compute Purchasing Models &amp; Cost Optimization</h4>
        <ul>
          <li><strong>On-Demand:</strong> Highest hourly rate, zero commitment; unpredictable/short-term workloads.</li>
          <li><strong>Reserved Instances (RIs) &amp; Savings Plans:</strong> 1-year or 3-year commitment → up to <strong>72% discount</strong>.</li>
          <li><strong>Spot Instances / Preemptible VMs:</strong> Spare capacity at up to <strong>90% discount</strong>; reclaimable with a <strong>2-minute termination notice</strong> (great for fault-tolerant batch &amp; stateless containers).</li>
          <li><strong>4 Cost Optimization Strategies:</strong> (1) <em>Rightsizing</em> (downsize idle <code>c5.2xlarge → c5.large</code>), (2) <em>Storage Lifecycle Transitions</em> (S3 → Glacier/Deep Archive), (3) <em>Zombie Resource Cleanup</em> (unattached EBS, orphaned Elastic IPs, old snapshots), (4) <em>Egress Traffic Management</em> (keep traffic intra-region/AZ via VPC Endpoints).</li>
        </ul>
      `,
      memoryTrick:
        '<strong>Observability = "M-L-T"</strong> (Metrics, Logs, Traces).<br><strong>Discounts:</strong> Reserved = <strong>72%</strong> | Spot = <strong>90%</strong> (2-min notice).<br><strong>Cost Cuts = "R-L-Z-E":</strong> <strong>R</strong>ightsizing, <strong>L</strong>ifecycle, <strong>Z</strong>ombie cleanup, <strong>E</strong>gress VPC Endpoints.',
      mistakes:
        'Deploying stateful production databases on <strong>Spot Instances</strong> (they can be reclaimed with 2 minutes notice!) or forgetting "Zombie Resources" like unattached EBS volumes and orphaned Elastic IPs that still accrue monthly charges.',
      exam: {
        twoMark:
          'Traditional monitoring asks <em>"Is the system broken?"</em>, while <strong>Observability</strong> asks <em>"Why is it behaving this way?"</em> using three pillars: <strong>Metrics</strong> (CloudWatch/Prometheus), <strong>Logs</strong> (Loki/OpenSearch), and <strong>Distributed Traces</strong> (X-Ray/Jaeger/OpenTelemetry).',
        fiveMark:
          'Compare On-Demand, Reserved Instances/Savings Plans (72% off), and Spot Instances (90% off, 2-min notice), and list 4 FinOps cost-optimization strategies.',
        tenMark:
          '1. Explain the 3 Pillars of Observability with tools.<br>2. Compare the 4 Auto-Scaling mechanisms (Reactive, Predictive/ML, Scheduled, K8s HPA).<br>3. Define FinOps, compare the 3 compute purchasing models, and detail Rightsizing, Storage Lifecycle, Zombie Cleanup, and Egress/VPC Endpoint optimization.',
        keywords: ['Observability (Metrics/Logs/Traces)', 'OpenTelemetry', 'FinOps', 'Reserved Instances (72%)', 'Spot Instances (90%, 2-min)', 'Rightsizing', 'Zombie Resources', 'VPC Endpoints']
      }
    },
    {
      id: 'u5-m10-cloud-native',
      diagramId: 'diag-12factor',
      eli5: 'The <strong>Twelve-Factor App</strong> is a 12-rule checklist for building cloud apps that never get stuck on one computer, like never writing secret passwords inside code, not saving files on the local desk, and shutting down cleanly in seconds. <strong>Netflix</strong> even breaks its own servers on purpose (Chaos Monkey) to prove its app won\'t crash!',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=12+Factor+App+Methodology+Cloud+Native+Netflix+Chaos+Monkey+Spotify+GCP' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=12+Factor+App+Methodology+Cloud+Native+Applications+in+Hindi' },
        { lang: 'Docs', label: 'The Twelve-Factor App', url: 'https://12factor.net/' }
      ],
      title: '10. Twelve-Factor App Methodology, Architectural Paradigms & Case Studies',
      source: 'Unit 5.pdf · Module 10 (Slides 83–91)',
      highYield: true,
      beginner:
        'Building apps for the cloud requires different habits than building for a single server. The <strong>Twelve-Factor App Methodology</strong> (created by Heroku engineers) is the classic 12-rule blueprint for building portable, horizontally scalable, resilient cloud-native software.',
      analogy:
        '<strong>12-Factor App = Shipping Container Standards:</strong> Just as standardized shipping containers fit any ship, crane, or train, a 12-factor app separates config from code, stays stateless, binds to a port, and shuts down fast, so Kubernetes or PaaS can move and scale it effortlessly.',
      definition:
        '<strong>Twelve-Factor App Methodology:</strong> A 12-principle blueprint formulated by Heroku engineers for building SaaS/cloud-native applications that are portable, declarative, stateless, and horizontally scalable.',
      technical: `
        <h4>A. The Twelve Factors (All 12 - Unit 5 Slides 85–87)</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>#</th><th>Factor</th><th>Core Rule</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><strong>Codebase</strong></td><td>One codebase tracked in revision control (Git), many deploys</td></tr>
            <tr><td>2</td><td><strong>Dependencies</strong></td><td>Explicitly declare and isolate dependencies (e.g., Docker, manifests)</td></tr>
            <tr><td>3</td><td><strong>Config</strong></td><td>Store configuration in environment variables, never hardcoded in code</td></tr>
            <tr><td>4</td><td><strong>Backing Services</strong></td><td>Treat DBs, queues, caches as attached swappable resources</td></tr>
            <tr><td>5</td><td><strong>Build, Release, Run</strong></td><td>Strictly separate build, release, and run stages</td></tr>
            <tr><td>6</td><td><strong>Processes</strong></td><td>Execute the app as one or more <strong>stateless</strong> share-nothing processes</td></tr>
            <tr><td>7</td><td><strong>Port Binding</strong></td><td>Export services via self-contained port binding (no external web server injection)</td></tr>
            <tr><td>8</td><td><strong>Concurrency</strong></td><td>Scale out horizontally via the process model</td></tr>
            <tr><td>9</td><td><strong>Disposability</strong></td><td>Maximize robustness with fast startup and graceful shutdown</td></tr>
            <tr><td>10</td><td><strong>Dev/Prod Parity</strong></td><td>Keep development, staging, and production as similar as possible</td></tr>
            <tr><td>11</td><td><strong>Logs</strong></td><td>Treat logs as continuous event streams (stdout), not local files</td></tr>
            <tr><td>12</td><td><strong>Admin Processes</strong></td><td>Run DB migrations/admin tasks as one-off processes in the same environment</td></tr>
          </tbody>
        </table></div>
        <h4>B. Architectural Paradigms &amp; Real-World Case Studies</h4>
        <ul>
          <li><strong>Monolith vs. Microservices vs. Serverless:</strong> Single deployable unit (simple initially, hard to scale independently) vs. decoupled independent services (Docker/K8s) vs. event-driven ephemeral functions (FaaS).</li>
          <li><strong>Netflix (AWS):</strong> Migrated after 2008 DB corruption; <strong>Simian Army</strong> (<em>Chaos Monkey</em> kills EC2 instances; <em>Chaos Kong</em> simulates entire AWS region failure); <strong>Active-Active Multi-Region</strong> (US-East/West, EU-West with Cassandra/DynamoDB Global Tables); <strong>Open Connect CDN</strong> (custom caching appliances inside ISPs).</li>
          <li><strong>Spotify (GCP):</strong> Migrated 1,200+ microservices to GCP; Hadoop/HDFS → <strong>Google BigQuery &amp; Cloud Dataflow (Apache Beam)</strong> (hours → minutes); Docker → <strong>GKE</strong>; <strong>Apache Kafka + GCP Pub/Sub</strong> for billions of daily play/skip events.</li>
        </ul>
      `,
      memoryTrick:
        '<strong>12-Factor Grouping (4×3):</strong><br>• <em>Setup (1–4):</em> Codebase, Dependencies, Config, Backing Services.<br>• <em>Run (5–8):</em> Build/Release/Run, Processes (stateless), Port Binding, Concurrency.<br>• <em>Ops (9–12):</em> Disposability, Dev/Prod Parity, Logs (streams), Admin Processes.',
      mistakes:
        'Hardcoding database passwords/API keys in code (violates Factor 3: Config), writing logs to local disk files inside containers (violates Factor 11: Logs as event streams), or confusing <em>Chaos Monkey</em> (instance failure) with <em>Chaos Kong</em> (entire AWS region failure).',
      exam: {
        twoMark:
          'In the Twelve-Factor App Methodology, <strong>Factor 3 (Config)</strong> requires storing configuration in environment variables rather than code, and <strong>Factor 6 (Processes)</strong> mandates running the app as stateless, share-nothing processes.',
        fiveMark:
          'List and briefly explain any 6 of the Twelve-Factor App principles, and distinguish Netflix\'s Chaos Monkey vs. Chaos Kong.',
        tenMark:
          'Explain all 12 factors of the Twelve-Factor App Methodology grouped logically, compare Monolith vs. Microservices vs. Serverless, and present the Netflix (AWS Active-Active, Simian Army, Open Connect) and Spotify (GCP BigQuery, Dataflow, GKE, Kafka/PubSub) case studies.',
        keywords: ['Twelve-Factor App', 'Stateless Processes', 'Env Config', 'Disposability', 'Logs as Event Streams', 'Chaos Monkey / Chaos Kong', 'Open Connect', 'GKE / BigQuery']
      },
      mcq: {
        question: 'Which Twelve-Factor App principle states that an application should never write logs to local container disk files, instead emitting them to stdout as unbuffered event streams?',
        options: ['Factor 3: Config', 'Factor 6: Processes', 'Factor 9: Disposability', 'Factor 11: Logs'],
        correct: 3,
        explanation: 'Unit 5 Slide 87: Factor 11 (Logs) treats logs as event streams routed to stdout for centralized aggregation (e.g., CloudWatch/Loki).'
      }
    }
  ]
};
