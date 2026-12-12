/* Hinglish Content Overlay for Cloud Computing Study Atlas (Units 3, 4 & 5) */
window.CLOUD_DATA = window.CLOUD_DATA || {};

window.CLOUD_DATA.hinglish = {
  units: {
    unit3: {
      title: 'Cloud Architecture, Service Models aur Deployment Models',
      overview:
        'Unit 3 cloud computing ki architectural neev banata hai: kaise Front-End clients Back-End provider infrastructure se baat karte hain, 4-layer cloud stack hardware ko kaise abstract karta hai, traditional client-server aur cloud mein kya farq hai, REST/SOAP/WSDL/UDDI protocols kaise kaam karte hain, aur IaaS, PaaS, SaaS, FaaS, XaaS Public, Private, Hybrid, Community aur Multi-Cloud par kaise map hote hain.'
    },
    unit4: {
      title: 'Virtualization, Containers, Kubernetes, SDN/SDS aur AWS Nitro',
      overview:
        'Unit 4 batata hai ki ek physical machine ke andar multiple isolated computers aur containers kaise chalte hain: Popek-Goldberg CPU virtualization, Memory/I/O virtualization (EPT, VirtIO, SR-IOV), Type 1 vs Type 2 Hypervisors aur KVM, Live VM Migration, Docker (namespaces + cgroups), Kubernetes architecture, SDN/SDS (Ceph CRUSH), aur Amazon EC2 ka Xen se AWS Nitro tak ka safar.'
    },
    unit5: {
      title: 'Cloud Storage, Security, IAM, DR, FinOps aur Cloud-Native Apps',
      overview:
        'Unit 5 production cloud operations cover karta hai: STaaS, SLAs aur Storage Tiering, Block vs File vs Object storage, HDFS aur CephFS, Amazon S3 / Swift / Ceph RGW, IAM (AuthN, AuthZ, Policy Evaluation), TLS/IPSec/MACsec aur Security Groups vs NACLs, Shared Responsibility Model aur privacy laws, Backup aur Disaster Recovery (RPO/RTO), Observability, Auto-Scaling, FinOps, aur 12-Factor Apps.'
    }
  },
  topics: {
    /* ==================== UNIT 3 ==================== */
    'u3-arch': {
      eli5: 'Socho tum app se pizza order kar rahe ho. Tumhari phone screen <strong>Front-End</strong> hai (jahan tum button dabate ho), aur door ek bada hidden kitchen jahan ovens, chefs aur guards hain wo <strong>Back-End</strong> hai. Cloud architecture bas isi screen aur bade computer room ko alag-alag rakhne ka tareeka hai.',
      beginner:
        'Cloud Computing Architecture ek technical blueprint hai jo batata hai ki hardware, virtualization software, networks aur security systems milkar Internet ke through services kaise dete hain. Iske do main hisse hote hain: <strong>Front-End</strong> (jo user dekhta hai - browser, mobile app, API Gateway) aur <strong>Back-End</strong> (provider ka datacenter, servers, hypervisors, storage, runtime, management aur security).',
      analogy:
        '<strong>Restaurant Analogy:</strong> Ek restaurant socho. <strong>Front-End</strong> wo dining area, menu aur waiter (API Gateway) hai jahan tum order dete ho. <strong>Back-End</strong> wo kitchen (compute &amp; storage), head chef (management/orchestration), pantry (distributed storage) aur safety inspector (security subsystem) hai. Tum khud kitchen mein jaakar gas nahi jalate, tum bas waiter ko request dete ho.',
      memoryTrick:
        '<strong>Mnemonic - "F-A" Front, "S-M-H-V-R" Back:</strong> Front-End = <em>Frontend Apps + API Gateway</em>. Back-End = <em><strong>S</strong>ecurity, <strong>M</strong>anagement, <strong>H</strong>ypervisor, <strong>V</strong>irtual Compute/Storage, <strong>R</strong>untime</em> ("<strong>S</strong>mart <strong>M</strong>anagers <strong>H</strong>andle <strong>V</strong>irtual <strong>R</strong>esources"). 4-layer stack ko neeche se upar yaad rakhne ke liye: <strong>P-I-P-S</strong> (Physical -> IaaS -> PaaS -> SaaS).',
      mistakes:
        'Students aksar sirf "Client aur Server" likh dete hain aur Front-End par <strong>API Gateway</strong> aur Back-End ke <strong>5 Subsystems</strong> (khaaskar Management aur Security Subsystem) bhool jaate hain. Exam mein dono halves aur 4-layer stack zaroor draw karo.'
    },
    'u3-client-server': {
      eli5: '<strong>Traditional Client-Server</strong> ek aisi dukaan jaisa hai jahan sirf ek counter hai - agar 1,000 log ek saath aa gaye toh line jam ho jaati hai. <strong>Cloud Architecture</strong> ek aisi smart dukaan hai jo bheed badhte hi turant 50 naye counters khol deti hai aur bheed kam hote hi band kar deti hai.',
      beginner:
        'Traditional Client-Server mein clients direct ek fixed, tightly coupled server (ya chhote cluster) se baat karte hain, jahan scaling mehengi aur manual hoti hai. Cloud Computing isko loosely coupled, distributed, virtualized aur elastic infrastructure se replace karta hai jo load ke hisaab se auto-scale hota hai aur pay-per-use par chalta hai.',
      analogy:
        '<strong>Personal Generator vs Bijli Grid:</strong> Traditional client-server matlab ghar mein apna generator rakhna - khud kharido, maintain karo, aur agar extra load aa jaye toh fail ho jaye. Cloud matlab state electricity grid - jitni bijli chahiye utni lo, unlimited capacity peeche ready hai, aur bill sirf utne ka do jitna use kiya.',
      memoryTrick:
        '<strong>Mnemonic - "S-C-A-L-E":</strong> Cloud beats Client-Server in <strong>S</strong>calability (elastic), <strong>C</strong>ost (OpEx pay-per-use vs CapEx), <strong>A</strong>vailability (multi-region HA), <strong>L</strong>ocation independence (access anywhere), and <strong>E</strong>fficiency (virtualized pooling).',
      mistakes:
        'Yeh mat likhna ki Cloud mein Client-Server model use hi nahi hota. Actually, Cloud bhi HTTP/API ke through client-server request-response use karta hai, bas Back-End ek single rigid server ki jagah virtualized, elastic, multi-tenant pool ban jaata hai.'
    },
    'u3-networks-protocols': {
      eli5: 'Agar cloud alag-alag cities hain, toh <strong>Network</strong> wo highway hai jo unhe jodta hai. <strong>Protocols</strong> (jaise HTTP, TCP, TLS) traffic rules hain, aur <strong>Web Services</strong> (REST, SOAP) wo trucks hain jo data ko ek app se doosre app tak safely pahunchate hain.',
      beginner:
        'Bina fast aur reliable network ke cloud useless hai. Broadband, Fiber aur Virtual Private Networks user ko cloud datacenter se jodte hain. Communication protocols (TCP/IP, HTTP/HTTPS, TLS, DNS) data ko packets mein todte hain, encrypt karte hain aur sahi jagah route karte hain. Web Services (REST aur SOAP/WSDL/UDDI) alag-alag languages mein likhe apps ko aapas mein baat karne dete hain.',
      analogy:
        '<strong>Postal System Analogy:</strong> <strong>Network</strong> sadak aur railway hai. <strong>TCP/IP</strong> envelope aur pin-code system hai jo letter ko sahi ghar pahunchata hai. <strong>TLS</strong> ek locked steel box hai taaki koi beech mein letter na padhe. <strong>REST</strong> ek simple postcard (halka, fast, JSON) hai, aur <strong>SOAP</strong> ek heavy registered legal parcel (strict XML rules, WSDL contract) hai.',
      memoryTrick:
        '<strong>SOAP Trio - "S-W-U":</strong> <strong>S</strong>OAP (message format), <strong>W</strong>SDL (service manual/contract), <strong>U</strong>DDI (phonebook/directory). <strong>REST vs SOAP:</strong> REST = <em>Relaxed, JSON, HTTP verbs, Fast</em>. SOAP = <em>Strict XML, Envelope, Enterprise security</em>.',
      mistakes:
        'Students aksar <strong>REST</strong> aur <strong>SOAP</strong> ko network protocols samajh lete hain - yeh Web Service architectures/protocols hain jo application layer par HTTP/HTTPS ke upar chalte hain. WSDL aur UDDI ka role alag-alag likhna mat bhoolna.'
    },
    'u3-service-models': {
      eli5: 'Socho tumhe pizza khana hai: <strong>On-Premises</strong> matlab ghar par aata goondho aur khud banao. <strong>IaaS</strong> matlab kitchen rent par lo. <strong>PaaS</strong> matlab pizza base aur oven ready mile, bas toppings daalo. <strong>SaaS</strong> matlab Zomato se seedha bana hua pizza mangwao. <strong>FaaS</strong> matlab har bite ke hisaab se pay karo!',
      beginner:
        'Cloud Service Models batate hain ki provider kitna kaam sambhalta hai aur tum kitna control rakhte ho: <strong>IaaS</strong> (raw VMs, storage, network deta hai), <strong>PaaS</strong> (code run karne ka ready platform aur runtime deta hai), <strong>SaaS</strong> (seedha ready-to-use software browser mein deta hai), <strong>FaaS / Serverless</strong> (sirf chhote functions chalata hai bina server manage kiye), aur <strong>XaaS</strong> (har cheez as a service).',
      analogy:
        '<strong>Pizza-as-a-Service (Classic):</strong><br>- <strong>On-Prem:</strong> Sab kuch khud banao (kitchen, oven, dough, toppings).<br>- <strong>IaaS:</strong> Kitchen + Oven rent par lo (AWS EC2), baaki khud banao.<br>- <strong>PaaS:</strong> Baked base + oven ready (Heroku/App Engine), tum sirf apni recipe/code daalo.<br>- <strong>SaaS:</strong> Restaurant mein baith kar ready pizza khao (Gmail, Google Docs).<br>- <strong>FaaS:</strong> Chef sirf tab aata hai jab order aaye aur sirf us ek slice ka bill banta hai (AWS Lambda).',
      memoryTrick:
        '<strong>Mnemonic - "I Manage More, SaaS Manages All":</strong> Neeche se upar provider ka control badhta hai: <strong>IaaS</strong> (tum OS+App manage karte ho) -> <strong>PaaS</strong> (tum sirf App+Data manage karte ho) -> <strong>SaaS</strong> (provider sab manage karta hai). Example trio: <strong>EC2</strong> (IaaS), <strong>Elastic Beanstalk / Heroku</strong> (PaaS), <strong>Gmail / Salesforce</strong> (SaaS).',
      mistakes:
        'Sabse badi galti: <strong>PaaS</strong> aur <strong>SaaS</strong> mein confuse hona. Yaad rakho: PaaS <em>developers</em> ke liye hota hai (apps banane/deploy karne ke liye), jabki SaaS <em>end-users</em> ke liye hota hai (ready software use karne ke liye). FaaS mein "serverless" ka matlab yeh nahi ki servers nahi hote - bas tumhe manage nahi karne padte!'
    },
    'u3-deployment-models': {
      eli5: '<strong>Public Cloud</strong> ek public bus jaisa hai (sasta, sabke liye). <strong>Private Cloud</strong> tumhari apni car hai (sirf tumhare liye, zyada privacy). <strong>Hybrid Cloud</strong> matlab roz metro/bus lo aur important trip ke liye apni car. <strong>Community Cloud</strong> matlab ek hi colony ya hospital group ke liye shared shuttle.',
      beginner:
        'Deployment Models batate hain ki cloud ka malik kaun hai aur use kaun access kar sakta hai: <strong>Public Cloud</strong> (AWS, Azure - sabke liye open, multi-tenant), <strong>Private Cloud</strong> (ek organization ke liye dedicated), <strong>Hybrid Cloud</strong> (Public + Private ka combo jo data/apps share kare), <strong>Community Cloud</strong> (similar organizations jaise banks ya universities ke liye shared), aur <strong>Multi-Cloud</strong> (ek se zyada public providers jaise AWS + GCP saath use karna).',
      analogy:
        '<strong>Housing Analogy:</strong><br>- <strong>Public Cloud:</strong> Hotel ya PG - kamre share hote hain, sasta hai, instant milta hai.<br>- <strong>Private Cloud:</strong> Apna khud ka bangla - poora control aur security, par kharcha zyada.<br>- <strong>Hybrid Cloud:</strong> Apna ghar + zaroorat padne par guest house book karna (cloud bursting).<br>- <strong>Community Cloud:</strong> Ek housing society jahan sirf doctors ya govt officers rehte hain aur amenities share karte hain.',
      memoryTrick:
        '<strong>Mnemonic - "P-P-H-C-M":</strong> <strong>P</strong>ublic (sabka), <strong>P</strong>rivate (apna), <strong>H</strong>ybrid (dono ka mix + bursting), <strong>C</strong>ommunity (same group/compliance), <strong>M</strong>ulti-Cloud (AWS + Azure saath, vendor lock-in se bachne ke liye).',
      mistakes:
        'Students aksar <strong>Hybrid Cloud</strong> aur <strong>Multi-Cloud</strong> ko ek hi samajh lete hain! <strong>Hybrid</strong> = Private + Public connected together. <strong>Multi-Cloud</strong> = 2 ya zyada Public Clouds (jaise AWS + Azure) use karna taaki ek provider par dependency (vendor lock-in) na rahe.'
    },
    'u3-platforms-cases': {
      eli5: 'Bade cloud providers jaise <strong>AWS, Azure aur GCP</strong> giant digital supermarkets hain. <strong>Netflix</strong> apni movies store aur stream karne ke liye AWS use karta hai, aur <strong>Spotify</strong> aapke liye gaane aur playlists recommend karne ke liye Google Cloud (GCP) use karta hai.',
      beginner:
        'Top cloud platforms: <strong>AWS</strong> (market leader: EC2, S3, Lambda), <strong>Microsoft Azure</strong> (enterprise + Windows/AD integration), <strong>Google Cloud (GCP)</strong> (Kubernetes, BigQuery, AI/ML mein strong), aur <strong>OpenStack</strong> (open-source private cloud). Real-world mein Netflix AWS par 100% chal kar globally scale karta hai, aur Spotify GCP ke BigQuery/Dataflow se crores users ke gaane analyze karta hai.',
      analogy:
        '<strong>Movie Studio Analogy:</strong> Socho Netflix aur Spotify ko apni khud ki power plants aur server buildings nahi banani padi. Unhone AWS aur GCP se ready-made high-speed factories rent par le li aur poora focus apni movies aur music recommendations par lagaya.',
      memoryTrick:
        '<strong>Platform Trio:</strong> <strong>AWS</strong> = EC2 + S3 + Lambda (First &amp; Largest). <strong>Azure</strong> = Enterprise + Hybrid + Microsoft stack. <strong>GCP</strong> = Containers (GKE) + Data/AI (BigQuery). <strong>Case Study Pair:</strong> <em>Netflix -> AWS</em>, <em>Spotify -> GCP</em>.',
      mistakes:
        'Case study question mein sirf company ka naam likh kar mat chhodo. Batana zaroori hai ki <strong>kyun</strong> unhone cloud liya (Netflix: 2008 DB corruption ke baad global elasticity aur high availability ke liye AWS; Spotify: fast data analytics ke liye GCP BigQuery/Dataflow).'
    },

    /* ==================== UNIT 4 ==================== */
    'u4-m1-cpu-virt': {
      eli5: 'Socho ek teacher (CPU) ke paas ek class hai. Normal OS mein sirf ek monitor (Kernel) class chalata hai. <strong>CPU Virtualization</strong> matlab ek Super-Teacher (Hypervisor) laana jo 4 alag-alag classes (VMs) ko ek hi room mein aise chalaye ki kisi ko pata hi na chale ki teacher shared hai.',
      beginner:
        'CPU Virtualization ek physical CPU ko multiple Virtual Machines (VMs) ke beech safely share karne ki technique hai. Popek aur Goldberg (1974) ne 3 rules diye ki CPU cleanly tab virtualize hota hai jab har sensitive instruction privileged ho aur Hypervisor (Ring 0) use trap kar sake. Purane x86 CPUs mein 17 sensitive instructions trap nahi hoti thi (virtualization hole), jise Binary Translation ya hardware extensions (Intel VT-x / AMD-V) se solve kiya gaya.',
      analogy:
        '<strong>Royal Court Analogy:</strong> CPU mein Rings hoti hain - Ring 0 (King / Kernel) aur Ring 3 (Citizens / Apps). Jab ek Guest OS (chhota Raja) aata hai aur khud ko King samajh kar direct order dene lagta hai, toh Hypervisor (Emperor / Ring -1) beech mein aakar uske order ko intercept (Trap-and-Emulate) karta hai taaki wo asli hardware kharab na kare.',
      memoryTrick:
        '<strong>Popek-Goldberg "E-R-E":</strong> <strong>E</strong>quivalence (same behavior), <strong>R</strong>esource Control (hypervisor holds hardware), <strong>E</strong>fficiency (most instructions run directly on CPU). <strong>x86 Hole Fix:</strong> Software = <em>Binary Translation</em> (VMware), Hardware = <em>Intel VT-x / AMD-V</em> (Ring -1 / Root mode).',
      mistakes:
        'Students <strong>Privileged</strong> aur <strong>Sensitive</strong> instructions ko ek maan lete hain. Yaad rakho: <em>Privileged</em> wo jo Ring 0 ke bahar trap kare; <em>Sensitive</em> wo jo hardware state badle ya padhe. Popek-Goldberg tab satisfy hota hai jab <strong>Sensitive subset of Privileged</strong> ho!'
    },
    'u4-m1-mem-io': {
      eli5: 'Jab multiple VMs ek hi RAM aur Network Card share karti hain, toh har VM ko lagna chahiye ki uski apni RAM aur apna Network Card hai. <strong>EPT/NPT</strong> RAM ke addresses translate karta hai, aur <strong>VirtIO / SR-IOV</strong> disk aur network ko super fast banata hai.',
      beginner:
        'Memory virtualization mein 3 levels hote hain: Guest Virtual Address (GVA) -> Guest Physical Address (GPA) -> Host Physical Address (HPA). Pehle Shadow Page Tables CPU par bojh daalti thi; ab hardware <strong>EPT (Intel) / NPT (AMD)</strong> is 2D translation ko fast karta hai. I/O mein 3 approaches hain: Full Emulation (slow), <strong>Paravirtualization (VirtIO)</strong> (fast shared ring buffers), aur <strong>SR-IOV</strong> (ek physical NIC khud ko multiple Virtual Functions mein tod kar VMs ko direct hardware speed deta hai).',
      analogy:
        '<strong>Hotel Room Keys Analogy:</strong><br>- <strong>Memory (GVA->GPA->HPA):</strong> Guest apni room number (GPA) bolta hai, reception desk (EPT) use asli building floor+room (HPA) par map karti hai.<br>- <strong>I/O Emulation:</strong> Har letter receptionist ke through bhejna (slow).<br>- <strong>VirtIO:</strong> Ek shared express dropbox.<br>- <strong>SR-IOV:</strong> Ek bade Wi-Fi router mein har guest ke liye apna alag physical antenna port de dena (near-native speed).',
      memoryTrick:
        '<strong>Memory:</strong> 3-step chain <strong>GVA -> GPA -> HPA</strong>; Hardware fix = <strong>EPT (Intel) / NPT (AMD)</strong>. <strong>I/O Speed Ladder:</strong> Emulation (slowest) < <strong>VirtIO</strong> (Paravirtualized, shared memory rings) < <strong>SR-IOV</strong> (Hardware VF passthrough, fastest).',
      mistakes:
        'Exam mein Shadow Page Tables aur EPT ka farq zaroor likho: Shadow Page Tables software-managed hoti hain (high VM-exit overhead), jabki EPT/NPT hardware-assisted 2D page walk karti hain.'
    },
    'u4-m2-hypervisors': {
      eli5: '<strong>Type 1 Hypervisor</strong> seedha bare-metal server par baith-ta hai (jaise ghar ki neev par seedha building) - super fast aur datacenters ke liye. <strong>Type 2 Hypervisor</strong> pehle Windows/Mac OS ke upar ek app ki tarah chalta hai (jaise laptop par VirtualBox) - practice ke liye best.',
      beginner:
        'Hypervisor (VMM) wo software hai jo VMs banata aur chalata hai. <strong>Type 1 (Bare-Metal)</strong> seedha hardware par chalta hai (VMware ESXi, Microsoft Hyper-V, Xen, KVM). <strong>Type 2 (Hosted)</strong> ek host OS ke upar chalta hai (VirtualBox, VMware Workstation). VMs ki disk files ko <strong>Machine Images</strong> kehte hain - jaise <strong>RAW</strong> (fastest, no extra features), <strong>QCOW2</strong> (snapshots + thin provisioning), aur <strong>VMDK / VHDX</strong>.',
      analogy:
        '<strong>Type 1 vs Type 2:</strong> Type 1 ek <em>dedicated racing car</em> hai jo seedha track par chalti hai. Type 2 ek <em>car simulator game</em> hai jo tumhare normal Windows laptop ke andar chalta hai - beech mein ek aur OS hone ki wajah se thoda slow hota hai.',
      memoryTrick:
        '<strong>KVM Special Point:</strong> KVM Linux kernel ko hi Type 1 hypervisor bana deta hai (hardware-assisted via VT-x/AMD-V + QEMU for I/O). <strong>Disk Formats:</strong> <strong>RAW</strong> (raw speed), <strong>QCOW2</strong> (QEMU Copy-On-Write: snapshots + compression), <strong>OVA/OVF</strong> (portable package).',
      mistakes:
        'KVM ko Type 2 mat bol dena! Kyunki KVM seedha Linux kernel space (Ring 0) mein hardware scheduling aur VT-x use karta hai, isliye industry aur exams mein ise <strong>Type 1 (Bare-Metal)</strong> hi maana jaata hai.'
    },
    'u4-m3-resource-virt': {
      eli5: '<strong>Live VM Migration</strong> matlab ek chalti hui train (VM) ko bina roke doosre track (doosre physical server) par shift kar dena - user ko pata bhi nahi chalta! Aur <strong>VXLAN</strong> ek aisa tunnel hai jo 4,096 VLAN ki limit tod kar cloud mein 1.6 crore virtual networks bana deta hai.',
      beginner:
        'Resource Virtualization mein Compute, Storage aur Network teeno pool hote hain. <strong>Live VM Migration (Pre-copy)</strong> mein VM ki RAM pages iteratively background mein copy hoti hain, phir millisecond ke liye VM pause hokar dirty pages transfer hote hain aur naye host par resume ho jaati hai (zero downtime). Network virtualization mein purana <strong>VLAN</strong> (12-bit, max 4094 networks) cloud ke liye chhota pad gaya, isliye <strong>VXLAN</strong> (24-bit VNI, 16 million networks, UDP encapsulation) use hota hai.',
      analogy:
        '<strong>Live Migration:</strong> Chalti hui car ka engine ya passenger bina ruke doosri car mein shift karna jabki music chalta rahe! <strong>VLAN vs VXLAN:</strong> VLAN ek chhota 4-digit apartment intercom hai (max 4094 flats), VXLAN ek poori city ka 24-bit postal code hai (1.6 crore flats).',
      memoryTrick:
        '<strong>Live Migration (Pre-copy) 3 Steps:</strong> 1. Push memory pages while running -> 2. Iterative dirty-page sync -> 3. Brief stop-and-copy + resume. <strong>VLAN vs VXLAN:</strong> 12-bit (4096) vs <strong>24-bit (16M)</strong>; Layer 2 vs <strong>L2-over-L3 UDP</strong>.',
      mistakes:
        'Yeh mat likhna ki Live Migration mein storage bhi har baar copy hota hai - datacenter mein dono hosts aksar <strong>shared storage (SAN/NAS/Ceph)</strong> use karte hain, isliye sirf RAM aur CPU state migrate hoti hai.'
    },
    'u4-m4-containers': {
      eli5: '<strong>VM</strong> ek poora alag ghar hai (apni kitchen, apna bathroom, apni bijli - bhari aur slow start). <strong>Container</strong> ek apartment flat hai - building ka main OS/kernel share karta hai, par apna room aur lock alag rakhta hai - seconds mein start aur super halka!',
      beginner:
        'Containers OS-level virtualization use karte hain: saare containers ek hi Host Linux Kernel share karte hain, par apne app aur dependencies ko alag pack karte hain. Iske peeche 2 Linux kernel primitives hain: <strong>Namespaces</strong> (isolation: PID, NET, MNT, UTS, IPC, USER) aur <strong>cgroups</strong> (resource limits: CPU, RAM, I/O). <strong>Docker</strong> ek container engine hai jo images (OverlayFS layers), Dockerfiles aur registries (Docker Hub) ke through containers banata aur chalata hai.',
      analogy:
        '<strong>Cargo Shipping Container:</strong> Jaise shipping container ke andar kuch bhi rakho (electronics, kapde), wo har ship, truck aur train par fit ho jaata hai, waise hi Docker container mein code + libraries pack hokar laptop, test server aur AWS sab jagah bilkul same chalta hai.',
      memoryTrick:
        '<strong>Container Primitives - "N-C-U":</strong> <strong>N</strong>amespaces ("What you can SEE" - isolation), <strong>c</strong>groups ("What you can USE" - CPU/RAM quota), <strong>U</strong>nionFS / OverlayFS (layered read-only image + thin writable layer).',
      mistakes:
        'Sabse common exam mistake: yeh likhna ki Containers mein apna alag Guest OS/Kernel hota hai. <strong>Nahi!</strong> Containers host OS ka <strong>kernel share</strong> karte hain; unke paas sirf apni user-space libraries/binaries hoti hain. Isi wajah se wo MBs mein hote hain aur milliseconds mein boot hote hain.'
    },
    'u4-m5-kubernetes': {
      eli5: 'Agar Docker ek shipping container hai, toh <strong>Kubernetes (K8s)</strong> us bade port ka Chief Manager hai jo hazaaron containers ko dekhta hai - kaun sa container crash hua use turant restart karta hai, aur bheed badhne par naye containers deploy kar deta hai.',
      beginner:
        'Kubernetes ek open-source container orchestration platform hai. Iske do parts hain: <strong>Control Plane (Master)</strong> aur <strong>Worker Nodes</strong>. Control Plane mein <strong>API Server</strong> (entry door), <strong>etcd</strong> (cluster database), <strong>Scheduler</strong> (Pods ko node assign karna), aur <strong>Controller Manager</strong> (desired state maintain karna) hote hain. Worker Node par <strong>kubelet</strong> (node agent), <strong>kube-proxy</strong> (networking) aur <strong>Container Runtime (containerd)</strong> Pods (smallest deployable unit) chalate hain.',
      analogy:
        '<strong>Orchestra Conductor / Airport ATC:</strong> Har musician ek container/Pod hai. <strong>Kubernetes Control Plane</strong> wo Air Traffic Control (ATC) hai jo decide karta hai kaun sa plane (Pod) kis runway (Worker Node) par land karega, aur agar ek plane kharab ho jaye toh turant backup plane bhejta hai.',
      memoryTrick:
        '<strong>Control Plane - "A-E-S-C":</strong> <strong>A</strong>PI Server, <strong>e</strong>tcd, <strong>S</strong>cheduler, <strong>C</strong>ontroller Manager. <strong>Worker Node - "K-P-R":</strong> <strong>k</strong>ubelet, kube-<strong>p</strong>roxy, Container <strong>R</strong>untime. Smallest unit = <strong>Pod</strong> (not Container!).',
      mistakes:
        'Exam mein yeh mat likhna ki Kubernetes mein smallest deployable unit "Container" hai - K8s mein smallest unit <strong>Pod</strong> hota hai (jiske andar 1 ya zyada tightly coupled containers hote hain). Aur Docker Swarm se alag, K8s ab Docker daemon ki jagah CRI (containerd) use karta hai.'
    },
    'u4-m6-sdn-sds': {
      eli5: 'Purane routers mein dimag (Control Plane) aur haath-pair (Data Plane) ek hi dabbe mein chipke hote the. <strong>SDN</strong> sabka dimag nikal kar ek central Smart Brain (Controller) mein rakh deta hai. <strong>SDS</strong> saste normal hard drives ko jod kar ek giant, self-healing storage pool bana deta hai.',
      beginner:
        '<strong>SDN (Software-Defined Networking)</strong> network ke Control Plane (routing decisions) ko Data Plane (packet forwarding) se alag karta hai. Central SDN Controller <strong>OpenFlow</strong> protocol ke zariye switches ko flow tables bhejta hai. <strong>SDS (Software-Defined Storage)</strong> storage software ko hardware se decouple karta hai; <strong>Ceph</strong> iska best example hai jo <strong>CRUSH algorithm</strong> use karke bina central lookup table ke mathematically calculate karta hai ki data kis disk (OSD) par rakha hai.',
      analogy:
        '<strong>Traffic Police vs Google Maps:</strong> Purana network matlab har chauraha par alag policewala jo khud sochta hai. <strong>SDN</strong> matlab ek central Google Maps Control Room jo poore shehar ki traffic lights ko ek saath smartly control karta hai. <strong>Ceph CRUSH</strong> matlab ek aisi formula book jisse bina kisi guard se pooche koi bhi turant calculate kar le ki kaun si file kis almari mein hai.',
      memoryTrick:
        '<strong>SDN Split:</strong> <em>Control Plane</em> (Brain / Controller) != <em>Data Plane</em> (Switches / Forwarding), connected by <strong>Southbound API (OpenFlow)</strong> &amp; <strong>Northbound API (REST)</strong>. <strong>Ceph = CRUSH</strong> (no metadata bottleneck, pseudo-random placement).',
      mistakes:
        'Students aksar OpenFlow ko Data Plane protocol bol dete hain - OpenFlow ek <strong>Southbound Control Protocol</strong> hai jo SDN Controller aur switches ke beech baat karwata hai. Ceph mein metadata server bottleneck nahi hota kyunki CRUSH mathematical hashing use karta hai.'
    },
    'u4-m7-aws-nitro': {
      eli5: 'Pehle AWS server ka main CPU hi guest VMs bhi chalata tha aur saath mein network, storage aur security ka kaam bhi karta tha (Xen hypervisor) - jisse CPU ki 20-30% power waste hoti thi. <strong>AWS Nitro</strong> ne yeh saare side-jobs alag dedicated chips (Nitro Cards) par daal diye, taaki 100% CPU aur RAM sirf tumhari VM ko mile!',
      beginner:
        'Amazon EC2 pehle heavily modified <strong>Xen</strong> hypervisor par chalta tha, jahan Dom0 (management domain) CPU aur I/O ka bada hissa kha jaata tha (virtualization tax). <strong>AWS Nitro System</strong> ne hypervisor ko minimal KVM par laaya aur VPC networking, EBS storage, local NVMe aur security ko dedicated hardware ASIC cards (Nitro Cards + Nitro Security Chip) par offload kar diya. Isse near-bare-metal performance, hardware-enforced security aur bare-metal instances possible hue.',
      analogy:
        '<strong>CEO vs Dedicated Assistants:</strong> Purana Xen matlab ek CEO jo khud coding bhi kare, khud phone bhi uthaye aur khud security guard bhi bane. <strong>AWS Nitro</strong> matlab CEO (Main CPU) ko 100% free chhod dena aur security, delivery, aur network ke liye dedicated specialist assistants (Nitro Cards) rakh dena.',
      memoryTrick:
        '<strong>Nitro 3 Pillars:</strong> 1. <strong>Nitro Cards</strong> (VPC, EBS, Instance Storage offload), 2. <strong>Nitro Security Chip</strong> (hardware root of trust), 3. <strong>Lightweight Nitro Hypervisor</strong> (minimal KVM, almost zero overhead).',
      mistakes:
        'Yeh mat likhna ki AWS Nitro mein hypervisor hota hi nahi hai - Nitro mein ek lightweight KVM-based hypervisor hota hai (except bare-metal instances), bas I/O aur management ka saara bojh Nitro Cards par offload kar diya jaata hai.'
    },

    /* ==================== UNIT 5 ==================== */
    'u5-m1-staas-sla': {
      eli5: '<strong>STaaS</strong> matlab Google Drive ya AWS S3 jaisa digital godown rent par lena. <strong>SLA</strong> wo pakka promise hai ki godown 99.99% time khula rahega. Aur <strong>Storage Tiering</strong> matlab roz pehenne wale kapde aage rakhna (Hot/SSD) aur sardi ke kapde box mein upar rakhna (Cold/Archive) taaki paise bachein.',
      beginner:
        '<strong>STaaS (Storage as a Service)</strong> pay-as-you-go model par scalable storage deta hai. Reliability measure karne ke liye <strong>SLA</strong> (Availability, Durability - jaise S3 ki 99.999999999% ya 11 nines durability) aur performance (IOPS, Latency, Throughput) use hote hain. Cost bachane ke liye <strong>Storage Tiering</strong> data ko access frequency ke hisaab se <strong>Hot</strong> (frequent, high cost/GB, low retrieval), <strong>Cool/Warm</strong> (infrequent), aur <strong>Cold/Archive</strong> (Glacier - ultra-cheap storage, slow retrieval) mein rakhta hai.',
      analogy:
        '<strong>Wardrobe Analogy:</strong><br>- <strong>Hot Tier:</strong> Daily wear shelf - turant haath lagao aur pehno.<br>- <strong>Warm/Cool Tier:</strong> Party wear cupboard - mahine mein ek baar nikaalte ho.<br>- <strong>Cold/Archive Tier:</strong> Bed ke neeche vacuum-sealed trunk - saalon tak sasta pada rehta hai, par nikaalne mein thoda time (retrieval delay) lagta hai.',
      memoryTrick:
        '<strong>Durability vs Availability:</strong> <strong>Durability</strong> = "Data kho toh nahi jayega?" (S3: 11 nines = 99.999999999%). <strong>Availability</strong> = "Abhi data access ho sakta hai kya?" (e.g. 99.99%). <strong>Tiers:</strong> Hot -> Cool -> Cold/Archive (Lifecycle Policies automate this).',
      mistakes:
        'Sabse badi exam galti: <strong>Availability</strong> aur <strong>Durability</strong> ko mix karna! Agar server 1 ghante ke liye down ho par data safe hai, toh Availability kam hui par Durability 100% rahi.'
    },
    'u5-m2-paradigms': {
      eli5: 'Data save karne ke 3 tareeke: <strong>Block Storage</strong> ek khaali plot hai jahan tum apna OS aur database banate ho (super fast). <strong>File Storage</strong> ek shared office folder hai jahan sab team members files rakhte hain. <strong>Object Storage</strong> ek giant luggage cloakroom hai jahan har bag par ek unique token (URL/Key) milta hai.',
      beginner:
        'Cloud mein 3 storage paradigms hain: <strong>Block Storage</strong> (EBS - fixed-size blocks, OS/DB ke liye ultra-low latency, iSCSI/NVMe), <strong>File Storage</strong> (EFS/NFS/SMB - hierarchical folders &amp; files, multiple VMs share kar sakti hain), aur <strong>Object Storage</strong> (S3 - flat namespace, Data + Rich Metadata + Unique ID, HTTP/REST API se access, unlimited scale).',
      analogy:
        '<strong>Storage Trio:</strong><br>- <strong>Block (EBS):</strong> Bike ka engine - direct attached, super fast, ek time par ek hi bike mein lagega.<br>- <strong>File (EFS):</strong> Office ki shared Almari - sab folders dekh aur edit kar sakte hain.<br>- <strong>Object (S3):</strong> Mall ka Valet Parking - car do aur token lo; andar kahan khadi hai usse matlab nahi, token dikhao aur wapas lo.',
      memoryTrick:
        '<strong>3-Line Exam Cheat:</strong> <strong>Block</strong> = Databases/Boot OS (EBS, SAN). <strong>File</strong> = Shared Folders/NFS (EFS, NAS). <strong>Object</strong> = Media/Backups/Static Web via HTTP REST (S3, Swift).',
      mistakes:
        'Object Storage mein "folders" asli directories nahi hote! S3 mein <code>photos/2026/pic.jpg</code> ek flat object key ka naam hai, koi nested filesystem directory nahi.'
    },
    'u5-m3-dfs': {
      eli5: 'Agar ek movie 100 GB ki hai aur ek hard disk chhoti pad jaye, toh <strong>Distributed File System (DFS)</strong> us file ko 128 MB ke chhote tukdon mein tod kar 10 alag computers par rakh deta hai, aur sabki 3-3 copies banata hai taaki ek computer kharab ho toh bhi data safe rahe.',
      beginner:
        'DFS multiple servers par faili files ko ek single unified filesystem ki tarah dikhata hai. <strong>HDFS (Hadoop)</strong> write-once-read-many (WORM) model par kaam karta hai: <strong>NameNode</strong> metadata rakhta hai aur <strong>DataNodes</strong> par 128 MB blocks (default 3x replication) store hote hain. <strong>CephFS</strong> POSIX-compliant distributed filesystem hai jo Ceph <strong>RADOS</strong> object store aur <strong>MDS (Metadata Server)</strong> par chalta hai, aur random read/write support karta hai.',
      analogy:
        '<strong>Library Index vs Book Shelves:</strong> HDFS mein <strong>NameNode</strong> wo Librarian hai jiske paas register hai ki kaun si book kis shelf par hai, aur <strong>DataNodes</strong> wo asli bookshelves hain jahan pages (blocks) rakhe hain.',
      memoryTrick:
        '<strong>HDFS vs CephFS:</strong> <strong>HDFS</strong> = Big Data batch (WORM, 128MB blocks, NameNode + DataNode). <strong>CephFS</strong> = General POSIX (Read/Write, RADOS + MDS + CRUSH).',
      mistakes:
        'HDFS ko normal database ya random-update filesystem mat bolna. HDFS <strong>append-only / WORM</strong> workloads ke liye bana hai aur NameNode RAM-bound hota hai (isliye millions of tiny files HDFS ke liye buri hoti hain).'
    },
    'u5-m4-object-storage': {
      eli5: '<strong>Object Storage</strong> (jaise Amazon S3) mein har photo, video ya PDF ek "Object" ban jaati hai - jisme File ka Data + uske baare mein jaankari (Metadata) + ek Unique ID hoti hai. Isse hum bina folder tree ke arabon files store aur web URL se access kar sakte hain.',
      beginner:
        'Object Storage architectures HTTP/REST APIs (PUT, GET, DELETE) par kaam karti hain aur petabytes/exabytes tak scale hoti hain. <strong>Amazon S3</strong> buckets aur keys use karta hai (strong read-after-write consistency). <strong>OpenStack Swift</strong> eventual consistency aur Consistent Hashing Ring par chalta hai. <strong>Ceph RGW (Rados Gateway)</strong> Ceph ke RADOS cluster ke upar S3 aur Swift compatible REST APIs deta hai.',
      analogy:
        '<strong>Amazon Warehouse:</strong> Traditional folder system mein sab saman category ke hisaab se rakha hota hai. Object storage ek automated Amazon warehouse hai jahan har item par ek barcode (Key + Metadata) chipka hota hai aur robot kisi bhi rack se use millisecond mein laa deta hai.',
      memoryTrick:
        '<strong>Object = D + M + ID:</strong> <strong>D</strong>ata (payload) + <strong>M</strong>etadata (key-value tags) + Unique <strong>ID</strong> (Key/URI). <strong>Engines:</strong> S3 (AWS), Swift (OpenStack Ring), Ceph RGW (S3/Swift API over RADOS).',
      mistakes:
        'Purane notes mein aksar likha hota hai ki S3 mein eventual consistency hoti hai - update note: <strong>December 2020 se Amazon S3 Strong Read-After-Write Consistency</strong> deta hai!'
    },
    'u5-m5-iam': {
      eli5: '<strong>IAM</strong> cloud office ka Security Guard aur ID Card system hai. Pehle wo check karta hai "Tum kaun ho?" (<strong>Authentication</strong> - ID card/password), phir check karta hai "Kya tum is room mein ja sakte ho?" (<strong>Authorization</strong> - permissions).',
      beginner:
        'IAM (Identity and Access Management) control karta hai ki cloud resources ko kaun aur kya access kar sakta hai. Core concepts: <strong>AuthN</strong> (identity verify karna) vs <strong>AuthZ</strong> (action allow/deny karna), <strong>Users</strong>, <strong>Groups</strong>, <strong>Roles</strong> (temporary STS credentials), aur JSON <strong>Policies</strong>. AWS Policy Evaluation Logic strict hai: <strong>Default Deny -> Explicit Deny always wins -> Explicit Allow</strong>. Best practice: <strong>Principle of Least Privilege</strong> aur MFA.',
      analogy:
        '<strong>Hotel Keycard Analogy:</strong> Check-in par Passport dikhana <strong>Authentication (AuthN)</strong> hai. Phir jo keycard milta hai jo sirf Room 304 aur Gym kholta hai (Manager office nahi), wo <strong>Authorization (AuthZ)</strong> hai. Agar Master Guard ne kisi room par "NO ENTRY" (Explicit Deny) laga diya, toh koi bhi card kaam nahi karega.',
      memoryTrick:
        '<strong>Policy Rule - "D-E-A":</strong> 1. <strong>D</strong>efault Deny, 2. <strong>E</strong>xplicit Deny ALWAYS wins (overrides Allow!), 3. Explicit <strong>A</strong>llow. <strong>AuthN</strong> = Who are you? <strong>AuthZ</strong> = What can you do?',
      mistakes:
        'Students aksar "Allow overrides Deny" likh dete hain - bilkul galat! Cloud IAM mein <strong>Explicit Deny hamesha jeet-ta hai</strong>, chahe kisi aur policy mein Allow likha ho.'
    },
    'u5-m6-crypto-network': {
      eli5: '<strong>Encryption</strong> matlab data ko secret code mein badalna taaki hacker padh na sake (jaise WhatsApp lock). <strong>Security Group</strong> ek aisa bodyguard hai jo sirf aapke room ke gate par khada hai, aur <strong>NACL</strong> poori building ke main gate ka guard hai jo badmashon ko seedha block (Deny) karta hai.',
      beginner:
        'Cloud security mein data 3 states mein protect hota hai: At-Rest (AES-256 + KMS), In-Transit (<strong>TLS 1.3</strong> Layer 4/7, <strong>IPSec</strong> Layer 3 VPN, <strong>MACsec</strong> Layer 2 datacenter links), aur In-Use. Network Isolation ke liye VPC mein 2 firewalls hote hain: <strong>Security Groups (SG)</strong> jo instance-level par <em>Stateful</em> hote hain (sirf Allow rules), aur <strong>Network ACLs (NACL)</strong> jo subnet-level par <em>Stateless</em> hote hain (Allow aur Deny dono rules).',
      analogy:
        '<strong>SG vs NACL:</strong><br>- <strong>NACL (Building Gate):</strong> Guard har aane aur jaane wale ko check karta hai (Stateless) aur kisi bhi suspicious bande ko blacklist (Explicit Deny) kar sakta hai.<br>- <strong>Security Group (Flat Door):</strong> Guard keval aane wale ko check karta hai; agar tumne guest ko andar bulaya, toh bahar jaate waqt dobara check nahi hoga (Stateful).',
      memoryTrick:
        '<strong>SG vs NACL:</strong> <strong>S</strong>G = <strong>S</strong>tateful, Instance-level, Allow only. <strong>N</strong>ACL = Stat<strong>e</strong>less (No state), Subnet-level, Allow + Deny. <strong>Crypto Layers:</strong> L2 = MACsec, L3 = IPSec, L4+ = TLS.',
      mistakes:
        'Stateless NACL mein sirf Inbound allow karke log Outbound rule bhool jaate hain - kyunki NACL stateless hai, return traffic (ephemeral ports 1024-65535) ke liye Outbound rule bhi explicitly likhna padta hai!'
    },
    'u5-m7-governance': {
      eli5: '<strong>Shared Responsibility Model</strong> ek rent ke ghar jaisa hai: Makan malik (Cloud Provider) building ki deewar, chhat aur main gate sambhalta hai. Kirayedaar (Customer) apne kamre ka tala lagana, samaan safe rakhna aur password share na karna sambhalta hai.',
      beginner:
        '<strong>Shared Responsibility Model</strong> security ki zimmedari baant-ta hai: Provider <strong>"Security OF the Cloud"</strong> (physical datacenters, hardware, network, hypervisor) dekhta hai, aur Customer <strong>"Security IN the Cloud"</strong> (customer data, IAM, OS patches in IaaS, encryption keys, firewall config) dekhta hai. IaaS mein customer ki zimmedari zyada hoti hai, SaaS mein provider ki. Privacy laws jaise <strong>GDPR</strong> (EU), <strong>HIPAA</strong> (US Healthcare), aur <strong>DPDP Act</strong> (India) data residency aur consent enforce karte hain.',
      analogy:
        '<strong>Bank Locker Analogy:</strong> Bank building, CCTV aur vault ki safety deta hai (Security OF the vault). Par agar tum apna locker khula chhod do ya apni chaabi kisi ko de do (Security IN the vault), toh bank zimmedar nahi hai!',
      memoryTrick:
        '<strong>"OF vs IN":</strong> Provider = Security <strong>OF</strong> the Cloud (Physical + Host). Customer = Security <strong>IN</strong> the Cloud (Data + IAM + Config). <strong>Privacy Trio:</strong> GDPR (EU), HIPAA (Health), DPDP (India).',
      mistakes:
        'Students aksar likhte hain ki "Cloud par data daalne ke baad saari security AWS/Azure ki zimmedari hai" - bilkul galat! Misconfigured S3 bucket ya weak IAM password hamesha <strong>Customer</strong> ki galti hoti hai.'
    },
    'u5-m8-dr': {
      eli5: 'Agar hospital ka computer crash ho jaye, toh do sawaal pooche jaate hain: <strong>RPO</strong> = "Kitne minutes pehle tak ka data wapas mil jayega?" (Data Loss limit). <strong>RTO</strong> = "Kitni der mein system wapas chaalu ho jayega?" (Downtime limit).',
      beginner:
        'Backup data ki copies banata hai; <strong>Disaster Recovery (DR)</strong> poore system ko fire, outage ya ransomware ke baad wapas zinda karne ka plan hai. Key metrics: <strong>RPO (Recovery Point Objective)</strong> = max tolerable data loss in time; <strong>RTO (Recovery Time Objective)</strong> = max tolerable downtime. 4 Cloud DR strategies (cost &amp; speed ke order mein): <strong>Backup &amp; Restore</strong> (cheapest, slow) -> <strong>Pilot Light</strong> (core DB running) -> <strong>Warm Standby</strong> (scaled-down copy live) -> <strong>Multi-Site Active-Active</strong> (near-zero RPO/RTO, costliest).',
      analogy:
        '<strong>Spare Tyre Analogy:</strong><br>- <strong>Backup &amp; Restore:</strong> Ghar se tyre mangwana (sasta, par 2 ghante lagenge).<br>- <strong>Pilot Light:</strong> Car mein spare tyre aur jack ready hai, bas lagana hai.<br>- <strong>Warm Standby:</strong> Peeche ek chhoti backup bike chal rahi hai.<br>- <strong>Active-Active:</strong> Do identical cars parallel chal rahi hain - ek rukte hi turant doosri mein baith jao (zero delay).',
      memoryTrick:
        '<strong>RPO vs RTO:</strong> R<strong>P</strong>O = <strong>P</strong>ast data loss (kitna peeche ja sakte hain). R<strong>T</strong>O = <strong>T</strong>ime to recover (kitni der band reh sakta hai). <strong>DR Ladder:</strong> Backup -> Pilot Light -> Warm Standby -> Active-Active.',
      mistakes:
        'RPO aur RTO ko aapas mein ulta mat likhna! Yaad rakho: RPO <em>data loss</em> measure karta hai (backup frequency se decide hota hai), aur RTO <em>recovery time</em> measure karta hai (failover speed se decide hota hai).'
    },
    'u5-m9-finops': {
      eli5: '<strong>Observability</strong> car ka dashboard hai jo batata hai engine garam ho raha hai ya petrol khatam hone wala hai (Metrics, Logs, Traces). <strong>Auto-Scaling</strong> bheed dekh kar servers badhata-ghatata hai. Aur <strong>FinOps</strong> ghar ke budget ki tarah cloud ka bijli-paani bill control karta hai.',
      beginner:
        'Cloud mein systems ko healthy rakhne ke liye <strong>3 Pillars of Observability</strong> use hote hain: <strong>Metrics</strong> (CPU/RAM numbers), <strong>Logs</strong> (event records), aur <strong>Traces</strong> (ek request ka poora path microservices mein). <strong>Auto-Scaling</strong> Horizontal (add/remove VMs - scale out/in) ya Vertical (increase CPU/RAM - scale up/down) hoti hai. <strong>FinOps</strong> (Inform, Optimize, Operate) cloud bill kam karne ke liye Rightsizing, Reserved/Spot Instances, aur idle resources band karne ka discipline hai.',
      analogy:
        '<strong>Smart AC Analogy:</strong> Thermometer aur app usage graph <strong>Observability</strong> hai. Room mein log aane par AC ki cooling khud badh jaana <strong>Auto-Scaling</strong> hai. Aur jab koi room mein na ho toh AC band karke bijli bill bachana <strong>FinOps</strong> hai.',
      memoryTrick:
        '<strong>Observability Trio - "M-L-T":</strong> <strong>M</strong>etrics, <strong>L</strong>ogs, <strong>T</strong>races. <strong>FinOps Loop - "I-O-O":</strong> <strong>I</strong>nform (visibility), <strong>O</strong>ptimize (rightsize/RI/Spot), <strong>O</strong>perate (automate budgets).',
      mistakes:
        '<strong>Monitoring</strong> aur <strong>Observability</strong> ko same mat likhna: Monitoring batata hai "kya toot gaya" (known unknowns), jabki Observability Logs+Metrics+Traces se batata hai "kyun toot gaya" (unknown unknowns).'
    },
    'u5-m10-cloud-native': {
      eli5: '<strong>Cloud-Native</strong> ka matlab aise apps banana jo shuru se hi cloud ke liye bane hon - jaise chhote-chhote Lego blocks (Microservices) jo containers mein chalte hain. <strong>12-Factor App</strong> in apps ko clean aur scalable banane ke 12 golden rules hain.',
      beginner:
        'Cloud-Native architecture Monolith ki jagah loosely coupled <strong>Microservices</strong>, <strong>Containers</strong>, <strong>CI/CD</strong> aur <strong>Stateless</strong> design use karti hai. <strong>Twelve-Factor App Methodology</strong> (Heroku) cloud apps banane ke 12 best practices deti hai: jaise single codebase, explicit dependencies, config in environment variables (code mein passwords nahi!), stateless processes, port binding, aur dev/prod parity.',
      analogy:
        '<strong>Food Court vs Single Giant Kitchen:</strong> <strong>Monolith</strong> ek giant kitchen hai jahan agar pizza oven kharab ho toh poori restaurant band. <strong>Microservices (Cloud-Native)</strong> ek food court hai jahan Pizza, Burger aur Chai ke alag-alag counters hain - ek counter upgrade ya fail ho toh baaki sab chalta rehta hai.',
      memoryTrick:
        '<strong>Top 12-Factor Rules to Remember:</strong> 1. Codebase (1 repo), 3. Config in Env Vars (no hardcoded secrets!), 6. Stateless Processes, 9. Disposability (fast startup/graceful shutdown), 11. Logs as Event Streams.',
      mistakes:
        'Har project ke liye Microservices best nahi hoti! Chhote teams aur early startups ke liye <strong>Modular Monolith</strong> aksar zyada fast aur sasta hota hai kyunki Microservices network latency aur operational complexity badha deti hain.'
    }
  }
};
