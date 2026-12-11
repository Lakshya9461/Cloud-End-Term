/* Unit 3: Cloud Architecture, Service Models, and Deployment Models */
window.CLOUD_DATA = window.CLOUD_DATA || {};

window.CLOUD_DATA.unit3 = {
  id: 'unit3',
  number: 'Unit 3',
  title: 'Cloud Architecture, Service Models & Deployment Models',
  source: 'Unit 3.pdf (48 slides) + Lecture 9 (Serverless Computing)',
  overview:
    'Unit 3 builds the architectural foundation of cloud computing: how front-end clients communicate with back-end provider infrastructure, how the 4-layer cloud stack abstracts hardware, how cloud differs from traditional client-server systems, the protocols and web services (REST/SOAP/WSDL/UDDI) that connect everything, and how IaaS, PaaS, SaaS, FaaS, and XaaS map onto Public, Private, Hybrid, Community, and Multi-Cloud deployments.',
  topics: [
    {
      id: 'u3-arch',
      eli5: 'Imagine ordering pizza on an app. Your phone screen is the <strong>Front-End</strong> (you tap buttons), and the giant hidden kitchen far away with ovens, cooks, and delivery guards is the <strong>Back-End</strong>. Cloud architecture is just splitting the screen you see from the giant computer room doing the work.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Cloud+Computing+Architecture+Front+End+Back+End+Cloud+Stack+explained' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Cloud+Computing+Architecture+in+Hindi+Front+End+Back+End' },
        { lang: 'Docs', label: 'NIST / AWS Cloud Docs', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html' }
      ],
      title: '1. Cloud Computing Architecture & The Cloud Stack',
      source: 'Unit 3.pdf (Slides 3–8)',
      highYield: true,
      beginner:
        'Cloud Computing Architecture is the technical blueprint of how hardware, virtualization software, networks, and security systems work together to deliver computing services over the Internet. It is divided into two main halves: the <strong>Front-End</strong> (everything the user touches, like a browser, mobile app, and API Gateway) and the <strong>Back-End</strong> (the provider\'s datacenter, servers, hypervisors, storage, runtime, management, and security).',
      analogy:
        '<strong>The Restaurant Analogy:</strong> Think of a restaurant. The <strong>Front-End</strong> is the dining area, menu, and waiter (API Gateway) where you place orders. The <strong>Back-End</strong> is the kitchen (compute & storage), head chef (management/orchestration), pantry (distributed storage), and health/safety inspector (security subsystem). You never walk into the kitchen to light the stove, you just send a request through the waiter.',
      definition:
        '<strong>Cloud Computing Architecture:</strong> The technical structure of front-end client interfaces and back-end provider subsystems (security, management, hypervisors, virtual compute/storage, and runtimes) collaborating over a network to deliver on-demand services.',
      technical: `
        <h4>A. Front-End Components (Client-Side)</h4>
        <ul>
          <li><strong>Client Devices &amp; Thin/Rich Interfaces:</strong> Web browsers, mobile apps, CLI tools, or edge devices used by end-users to consume cloud services.</li>
          <li><strong>API Gateway / Router:</strong> The single entry door that handles traffic routing, protocol conversion, rate limiting, and initial authentication.</li>
        </ul>
        <h4>B. Back-End Subsystems (Cloud Provider Side)</h4>
        <ol>
          <li><strong>Security Subsystem:</strong> Identity and Access Management (IAM), encryption, firewalls, and compliance enforcement.</li>
          <li><strong>Management System:</strong> Resource provisioning, dynamic auto-scaling, health monitoring, and usage-based billing/metering.</li>
          <li><strong>Hypervisor / Virtualization Layer:</strong> Abstracts physical CPU, RAM, storage, and NICs into isolated VMs (e.g., KVM, VMware ESXi, Microsoft Hyper-V).</li>
          <li><strong>Virtual Compute &amp; Storage:</strong> Distributed storage engines (e.g., AWS S3, HDFS) and virtual compute instances (e.g., Amazon EC2).</li>
          <li><strong>Runtime Environment:</strong> Container engines (Docker, Kubernetes) and language execution runtimes for applications.</li>
        </ol>
        <h4>C. The 4-Layer Cloud Computing Stack</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Layer</th><th>Name</th><th>Description</th><th>Key Components</th></tr></thead>
          <tbody>
            <tr><td>Layer 4</td><td>Applications (SaaS)</td><td>End-user software delivered over the web</td><td>CRM, Email, Web Suites</td></tr>
            <tr><td>Layer 3</td><td>Platform (PaaS)</td><td>Developer environments, runtimes &amp; APIs</td><td>Database engines, Runtimes, Middleware</td></tr>
            <tr><td>Layer 2</td><td>Infrastructure (IaaS)</td><td>Virtualized raw hardware resources</td><td>VMs, Virtual Networks, Block Storage</td></tr>
            <tr><td>Layer 1</td><td>Physical Hardware</td><td>Datacenter physical infrastructure</td><td>Physical Servers, Switches, SAN Storage</td></tr>
          </tbody>
        </table></div>
      `,
      diagramId: 'diag-cloud-arch',
      memoryTrick:
        '<strong>Mnemonic - "F-A" Front, "S-M-H-V-R" Back:</strong> Front-End = <em>Frontend Apps + API Gateway</em>. Back-End = <em><strong>S</strong>ecurity, <strong>M</strong>anagement, <strong>H</strong>ypervisor, <strong>V</strong>irtual Compute/Storage, <strong>R</strong>untime</em> ("<strong>S</strong>mart <strong>M</strong>anagers <strong>H</strong>andle <strong>V</strong>irtual <strong>R</strong>esources"). For the 4-layer stack bottom-up, remember <strong>P-I-P-S</strong>: <em>Physical → IaaS → PaaS → SaaS</em>.',
      mistakes:
        'Students often list only "Client and Server" for Cloud Architecture and forget the <strong>API Gateway</strong> on the front-end and the <strong>5 Back-End subsystems</strong> (especially Management System and Security Subsystem). Always draw both halves and label the 4-layer stack.',
      exam: {
        twoMark:
          'Cloud Computing Architecture is the structural design of cloud components split into a <strong>Front-End</strong> (client devices, UI, and API Gateway) and a <strong>Back-End</strong> (provider\'s physical hardware, hypervisor, virtual compute/storage, runtime, management, and security subsystems) connected over the Internet.',
        fiveMark:
          '1. <strong>Definition:</strong> Define Front-End and Back-End.<br>2. <strong>Front-End:</strong> Client devices (thin/rich) + API Gateway (routing, protocol conversion, initial auth).<br>3. <strong>Back-End (5 Subsystems):</strong> Security (IAM, encryption), Management (provisioning, scaling, billing), Hypervisor (KVM/ESXi/Hyper-V), Virtual Compute &amp; Storage (EC2, S3/HDFS), Runtime (Docker/K8s).<br>4. <strong>4-Layer Stack:</strong> Layer 1 Physical Hardware → Layer 2 IaaS → Layer 3 PaaS → Layer 4 SaaS.',
        tenMark:
          'Write a structured answer covering: (a) Definition &amp; Front-End vs. Back-End split with a labeled block diagram; (b) Detailed explanation of Front-End (Client UI + API Gateway) and all 5 Back-End subsystems with examples; (c) The 4-Layer Cloud Computing Stack table (Physical, IaaS, PaaS, SaaS) showing how each layer abstracts the one below it; (d) Real-world flow of a user request from browser → API Gateway → IAM → Runtime/VM → Storage.',
        keywords: ['Front-End', 'Back-End', 'API Gateway', 'Security Subsystem', 'Management System', 'Hypervisor', 'Cloud Stack (PIPS)']
      },
      mcq: {
        question: 'Which layer of the cloud computing architecture is responsible for managing hypervisors and hardware virtualization?',
        options: [
          'Front-End Client Layer',
          'Back-End Management and Virtualization Subsystem',
          'Web Service WSDL Layer',
          'Application User Interface Layer'
        ],
        correct: 1,
        explanation: 'Directly from Unit 3 MCQ 1: Hypervisors (KVM, ESXi, Hyper-V) and resource provisioning reside in the Back-End Management and Virtualization Subsystem on the cloud provider side.'
      }
    },
    {
      id: 'u3-client-server',
      diagramId: 'diag-client-server',
      eli5: 'Buying your own giant school bus when you only need a ride once a year is <strong>Traditional Client-Server</strong> (expensive and sits empty). Calling extra cabs only when your friends visit and paying only for that ride is <strong>Cloud Architecture</strong>.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Traditional+Client+Server+vs+Cloud+Computing+Architecture+Horizontal+Vertical+Scaling' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Traditional+Client+Server+vs+Cloud+Computing+in+Hindi' },
        { lang: 'Docs', label: 'AWS Auto Scaling Docs', url: 'https://docs.aws.amazon.com/autoscaling/' }
      ],
      title: '2. Traditional Client–Server vs. Cloud Architecture',
      source: 'Unit 3.pdf (Slides 9–11)',
      highYield: true,
      beginner:
        'Traditional Client–Server systems run on dedicated physical servers in an organization\'s own datacenter, you buy the hardware upfront and scale by upgrading that machine. Cloud Architecture turns static hardware into elastic, multi-tenant pools of virtualized resources that scale out automatically in seconds and charge only for what you use.',
      analogy:
        '<strong>Owning a Bus vs. Ride-Hailing Fleet:</strong> Buying physical servers for a Black Friday sale is like buying 50 buses for one festival day, they sit empty in your parking lot for the other 364 days. Cloud auto-scaling is like summoning 50 extra cabs on demand for 4 hours and releasing them when the crowd clears.',
      definition:
        '<strong>Horizontal Scaling (Scale-Out) vs. Vertical Scaling (Scale-Up):</strong> Vertical scaling upgrades CPU/RAM on a single machine (limited by hardware ceiling), whereas horizontal scaling adds more VM/container instances behind a load balancer.',
      technical: `
        <div class="table-wrap"><table>
          <thead><tr><th>Parameter</th><th>Traditional Client–Server</th><th>Cloud Computing Architecture</th></tr></thead>
          <tbody>
            <tr><td><strong>Resource Provisioning</strong></td><td>Manual (days to weeks for hardware procurement)</td><td>Automated &amp; Instant (API/CLI triggered in seconds)</td></tr>
            <tr><td><strong>Scalability</strong></td><td>Vertical (Scale-Up: upgrade single server hardware)</td><td>Horizontal (Scale-Out: elastic auto-scaling groups)</td></tr>
            <tr><td><strong>Cost Model</strong></td><td>CapEx (High upfront Capital Expenditure)</td><td>OpEx (Pay-as-you-go Operational Expenditure)</td></tr>
            <tr><td><strong>Multi-Tenancy</strong></td><td>Single-tenant (Dedicated hardware for 1 org)</td><td>Multi-tenant (Shared hardware via virtualization)</td></tr>
            <tr><td><strong>Fault Tolerance</strong></td><td>Hardware redundancy required (expensive SPOFs)</td><td>Built-in self-healing, multi-AZ replication, load balancing</td></tr>
            <tr><td><strong>Location Dependency</strong></td><td>Tied to local data centers / intranet</td><td>Ubiquitous access from anywhere over HTTP/HTTPS</td></tr>
            <tr><td><strong>Maintenance &amp; Patching</strong></td><td>Internal IT team handles OS, hardware, firmware</td><td>Managed by Cloud Provider (Hardware, Hypervisor, Firmware)</td></tr>
          </tbody>
        </table></div>
        <p><strong>Black Friday E-Commerce Example:</strong> A traditional store must buy 50 extra physical servers in advance (idle 364 days/year). Cloud architecture uses auto-scaling to spin up 50 extra VM instances automatically when CPU hits 70%, and terminates them when traffic drops.</p>
      `,
      memoryTrick:
        '<strong>"P-S-C-M-F-L-M" (7 Comparison Axes):</strong> <em>Provisioning, Scalability, Cost (CapEx vs OpEx), Multi-tenancy, Fault tolerance, Location, Maintenance</em>. Remember: <strong>Up = Vertical</strong> (one taller tower), <strong>Out = Horizontal</strong> (more houses side-by-side).',
      mistakes:
        'Confusing Horizontal Scaling (Scale-Out) with Vertical Scaling (Scale-Up). Adding more VMs behind a load balancer is always <strong>Horizontal (Scale-Out)</strong>.',
      exam: {
        twoMark:
          'Traditional Client–Server relies on dedicated on-premises hardware with manual provisioning, vertical scaling, and CapEx pricing; Cloud Architecture uses virtualized multi-tenant pools with automated provisioning, horizontal auto-scaling, and OpEx pay-as-you-go pricing.',
        fiveMark:
          'Present the 7-parameter comparison table (Provisioning, Scalability, Cost Model, Multi-Tenancy, Fault Tolerance, Location Dependency, Maintenance) and briefly illustrate with the Black Friday auto-scaling example.',
        tenMark:
          'Explain core architectural differences between static dedicated client-server setups and elastic multi-tenant cloud architectures; provide the full 7-row comparison matrix; explain Vertical vs. Horizontal scaling; and walk through the Black Friday e-commerce traffic spike scenario quantifying resource waste vs. elastic billing.',
        keywords: ['CapEx vs OpEx', 'Vertical Scaling (Scale-Up)', 'Horizontal Scaling (Scale-Out)', 'Multi-tenancy', 'Multi-AZ', 'Auto-scaling']
      },
      mcq: {
        question: 'Scaling an application by adding more virtual machine instances behind a load balancer is known as:',
        options: [
          'Vertical Scaling (Scale-Up)',
          'Horizontal Scaling (Scale-Out)',
          'Serverless Sharding',
          'Static Provisioning'
        ],
        correct: 1,
        explanation: 'Directly from Unit 3 MCQ 2: Adding more instances side-by-side behind a load balancer is Horizontal Scaling (Scale-Out). Upgrading CPU/RAM of a single machine is Vertical Scaling (Scale-Up).'
      }
    },
    {
      id: 'u3-networks-protocols',
      diagramId: 'diag-protocols-ws',
      eli5: 'Computers talk to each other using rules called <strong>protocols</strong>, just like people use phone calls, postcards, or walkie-talkies. <strong>REST</strong> is a neat postcard, <strong>gRPC</strong> is super-fast factory mail, <strong>MQTT</strong> is a tiny walkie-talkie for sensors, and <strong>WebSockets</strong> is a live phone call.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Cloud+Communication+Protocols+REST+gRPC+MQTT+WebSockets+SOAP+WSDL+UDDI' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=SOAP+vs+REST+WSDL+UDDI+MQTT+WebSockets+in+Hindi' },
        { lang: 'Docs', label: 'MDN HTTP & WebSockets', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API' }
      ],
      title: '3. Role of Networks, Communication Protocols & Web Services',
      source: 'Unit 3.pdf (Slides 12–17)',
      highYield: true,
      beginner:
        'Networks are the nervous system of cloud computing, without fast, reliable networks, cloud resources cannot be reached. To let different apps, IoT devices, browsers, and microservices talk across the Internet, clouds rely on standardized communication protocols (HTTP/HTTPS, REST, gRPC, MQTT, WebSockets) and Web Service standards (SOAP, REST, WSDL, UDDI).',
      analogy:
        '<strong>Postal &amp; Couriers Analogy:</strong> <strong>HTTP/HTTPS</strong> is standard registered mail; <strong>REST</strong> is a clean standardized form postcard (JSON); <strong>gRPC</strong> is an internal pneumatic tube inside a factory (ultra-fast binary); <strong>MQTT</strong> is a lightweight walkie-talkie for battery-powered field sensors; <strong>WebSockets</strong> is an open phone call where both sides speak anytime.',
      definition:
        '<strong>Web Services:</strong> Standardized software interfaces (SOAP or REST) that allow heterogeneous cloud applications on different platforms to interoperate over standard web protocols.',
      technical: `
        <h4>A. 4 Pillars of Cloud Networking</h4>
        <ul>
          <li><strong>Bandwidth &amp; Latency:</strong> High latency degrades interactive cloud UIs; sufficient bandwidth prevents bottlenecks.</li>
          <li><strong>Software-Defined Networking (SDN):</strong> Separates control plane from data forwarding plane for programmatic virtual routers/switches/firewalls (e.g., AWS VPC, Azure VNet).</li>
          <li><strong>Network Virtualization:</strong> Creates isolated virtual networks over shared physical hardware.</li>
          <li><strong>Content Delivery Networks (CDNs):</strong> Edge servers caching static content near end-users to cut origin latency.</li>
        </ul>
        <h4>B. Key Communication Protocols</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Protocol</th><th>Full Form / Style</th><th>Primary Cloud Use</th></tr></thead>
          <tbody>
            <tr><td><strong>HTTP / HTTPS</strong></td><td>HyperText Transfer Protocol (Secure)</td><td>Foundational web &amp; cloud application transport</td></tr>
            <tr><td><strong>REST</strong></td><td>Representational State Transfer</td><td>Stateless Web APIs using GET/POST/PUT/DELETE + JSON</td></tr>
            <tr><td><strong>gRPC</strong></td><td>Google Remote Procedure Call</td><td>High-speed microservice-to-microservice communication</td></tr>
            <tr><td><strong>MQTT</strong></td><td>Message Queuing Telemetry Transport</td><td>Lightweight pub/sub for constrained IoT devices</td></tr>
            <tr><td><strong>WebSockets</strong></td><td>Full-duplex bidirectional TCP</td><td>Real-time two-way apps (chat, live stock tickers)</td></tr>
          </tbody>
        </table></div>
        <h4>C. Web Services Architecture: SOAP vs. REST, WSDL &amp; UDDI</h4>
        <ul>
          <li><strong>SOAP (Simple Object Access Protocol):</strong> XML-based, rigid enterprise protocol with built-in <code>WS-Security</code> standards. Uses <strong>WSDL</strong> (Web Services Description Language - XML schema describing service methods) and <strong>UDDI</strong> (Universal Description, Discovery, and Integration - service registry).</li>
          <li><strong>RESTful Web Services:</strong> Stateless, cacheable, lightweight services over HTTP/HTTPS, commonly using JSON payloads.</li>
        </ul>
      `,
      memoryTrick:
        '<strong>Slide 15 &amp; 17 Memory Tricks:</strong><br>• <code>HTTP/HTTPS</code> → Web communication | <code>REST</code> → Web APIs (HTTP + JSON) | <code>gRPC</code> → Fast microservices | <code>MQTT</code> → IoT devices | <code>WebSockets</code> → Real-time 2-way.<br>• <code>SOAP</code> = XML + WS-Security | <code>WSDL</code> = <strong>D</strong>escribes the service | <code>UDDI</code> = <strong>D</strong>iscovers the service (like a phonebook).',
      mistakes:
        'Mixing up <strong>WSDL</strong> (describes *how* to call a SOAP service) and <strong>UDDI</strong> (directory to *find/discover* web services), or calling REST a "protocol" (REST is an <em>architectural style</em> using HTTP, whereas SOAP and gRPC are protocols).',
      exam: {
        twoMark:
          '<strong>WSDL</strong> (Web Services Description Language) is an XML document that describes a web service\'s methods and endpoints, while <strong>UDDI</strong> (Universal Description, Discovery, and Integration) is a registry used to publish and discover web services.',
        fiveMark:
          'List and explain the 5 key cloud communication protocols (HTTP/HTTPS, REST, gRPC, MQTT, WebSockets) with one use case each, and briefly distinguish SOAP (XML + WSDL/UDDI) from REST (stateless HTTP + JSON).',
        tenMark:
          '1. Explain the 4 roles of networking in cloud computing (Bandwidth/Latency, SDN, Network Virtualization, CDNs).<br>2. Detail all 5 communication protocols (HTTP/HTTPS, REST, gRPC, MQTT, WebSockets) with their mechanisms.<br>3. Explain Web Services Architecture comparing SOAP (XML, WS-Security, WSDL, UDDI) vs. RESTful Web Services (stateless, cacheable, JSON).',
        keywords: ['SDN', 'CDN', 'REST', 'gRPC', 'MQTT', 'WebSockets', 'SOAP', 'WSDL', 'UDDI']
      }
    },
    {
      id: 'u3-service-models',
      eli5: 'If you want to eat pizza: making it from scratch at home is <strong>On-Premises</strong>; renting a kitchen is <strong>IaaS</strong>; ordering dough &amp; sauce ready to bake is <strong>PaaS</strong>; paying only per slice eaten is <strong>FaaS/Serverless</strong>; and sitting at a restaurant where everything is served is <strong>SaaS</strong>.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=IaaS+PaaS+SaaS+FaaS+Serverless+Cloud+Service+Models+explained' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=IaaS+PaaS+SaaS+FaaS+Serverless+Computing+in+Hindi' },
        { lang: 'Docs', label: 'AWS Serverless / Lambda', url: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html' }
      ],
      title: '4. Cloud Service Models (IaaS, PaaS, SaaS, FaaS/Serverless & XaaS)',
      source: 'Unit 3.pdf (Slides 18–24) + Lecture 9 (Serverless Computing)',
      highYield: true,
      beginner:
        'Cloud Service Models define how much of the computing stack you manage versus how much the cloud provider manages. Moving from <strong>On-Premises → IaaS → PaaS → FaaS → SaaS</strong> trades low-level control for convenience and speed.',
      analogy:
        '<strong>Transportation / Pizza Analogy:</strong><br>• <strong>On-Premises:</strong> Buy and maintain your own car (insurance, fuel, repairs, driving).<br>• <strong>IaaS:</strong> Rent a car (provider maintains the engine/tires; you choose the route and drive).<br>• <strong>PaaS:</strong> Take a taxi/Uber (you just give the destination; driver handles car &amp; traffic).<br>• <strong>FaaS (Serverless):</strong> Pay per trip segment on a scooter, only charged for the exact seconds you ride, scales to zero when parked.<br>• <strong>SaaS:</strong> Ride a public bus/metro (fixed route, zero maintenance, just hop on).',
      definition:
        '<strong>IaaS / PaaS / SaaS / FaaS:</strong> Delivery models offering raw virtualized infrastructure (IaaS), managed application runtimes (PaaS), complete end-user software (SaaS), or event-driven ephemeral functions (FaaS).',
      technical: `
        <h4>A. The Four Core Models + XaaS</h4>
        <ul>
          <li><strong>IaaS (Infrastructure as a Service):</strong> Raw virtualized compute, storage, and networking. <em>User manages:</em> OS, Middleware, Runtime, Data, Apps. <em>Examples:</em> Amazon EC2, Google Compute Engine (GCE), Azure VMs. <em>Use cases:</em> Lift-and-shift migration, HPC, custom OS.</li>
          <li><strong>PaaS (Platform as a Service):</strong> Managed hardware, OS, middleware, runtime, and auto-scaling. <em>User manages:</em> Apps &amp; Data. <em>Examples:</em> Heroku, AWS Elastic Beanstalk, Google App Engine. <em>Use cases:</em> Web/mobile backends, rapid prototyping.</li>
          <li><strong>SaaS (Software as a Service):</strong> Complete subscription web applications. <em>User manages:</em> User data, access rights, app settings. <em>Examples:</em> Google Workspace, Salesforce, Microsoft 365, Dropbox.</li>
          <li><strong>FaaS / Serverless Computing:</strong> Event-driven granular functions that <strong>scale to zero</strong> when idle and bill by millisecond execution &amp; memory. <em>User manages:</em> Function code &amp; data only. <em>Examples:</em> AWS Lambda, Azure Functions, Google Cloud Functions.</li>
          <li><strong>XaaS (Everything as a Service):</strong> DBaaS (Amazon RDS, Cloud Spanner), DaaS (Amazon WorkSpaces), SECaaS (Cloudflare WAF, Zscaler), AIaaS (OpenAI API, Google Vertex AI, AWS SageMaker).</li>
        </ul>
        <h4>B. Who Manages What? Responsibility Matrix (Unit 3 Slide 24)</h4>
        <div class="table-wrap"><table>
          <thead><tr><th>Stack Layer</th><th>On-Premises</th><th>IaaS</th><th>PaaS</th><th>SaaS</th><th>FaaS</th></tr></thead>
          <tbody>
            <tr><td>Application Code</td><td>User</td><td>User</td><td>User</td><td>Provider</td><td>User (Function)</td></tr>
            <tr><td>Data &amp; Access</td><td>User</td><td>User</td><td>User</td><td>User</td><td>User</td></tr>
            <tr><td>Runtime</td><td>User</td><td>User</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
            <tr><td>Middleware</td><td>User</td><td>User</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
            <tr><td>Operating System</td><td>User</td><td>User</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
            <tr><td>Virtualization / Hypervisor</td><td>User</td><td>Provider</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
            <tr><td>Servers, Storage &amp; Networking</td><td>User</td><td>Provider</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
          </tbody>
        </table></div>
        <h4>C. Serverless Deep-Dive (Supplement from Lecture 9)</h4>
        <p><strong>Important:</strong> Serverless ≠ No Servers! Servers still run, but provisioning, patching, and scaling are completely hidden. Billing formula: <code>Cost ≈ Executions × Duration × Resource Allocation</code>.</p>
        <ul>
          <li><strong>Challenges:</strong> <em>Cold Start</em> (initialization latency when spinning up a new container), <em>Vendor Lock-in</em>, <em>Execution Limits</em> (max duration/memory), <em>Distributed Debugging Complexity</em>.</li>
          <li><strong>5 Design Principles:</strong> (1) Keep functions small (single responsibility), (2) Prefer stateless functions, (3) Event-driven communication, (4) Design for failure (retries, timeouts, dead-letter queues), (5) Monitor everything (logs, metrics, traces).</li>
        </ul>
      `,
      diagramId: 'diag-service-models',
      memoryTrick:
        '<strong>"Data Never Leaves User":</strong> Across ALL models (even SaaS &amp; FaaS!), <strong>Data &amp; Access</strong> is ALWAYS managed by the User! As you step right (IaaS → PaaS → SaaS), draw the Provider line higher: IaaS stops at Hypervisor; PaaS stops at Runtime; SaaS takes Application Code too.',
      mistakes:
        'Saying "Serverless has no servers" (false - servers exist, they are just provider-managed) or thinking the provider manages user Data &amp; Access in SaaS (false - the customer still owns data governance and access rights).',
      exam: {
        twoMark:
          '<strong>IaaS</strong> delivers virtualized compute/storage/network where the user manages OS and above (e.g., EC2); <strong>PaaS</strong> manages OS and runtime so users deploy only code and data (e.g., App Engine); <strong>SaaS</strong> delivers complete applications over the web (e.g., Google Workspace).',
        fiveMark:
          'Draw the "Who Manages What?" Responsibility Matrix for On-Premises, IaaS, PaaS, SaaS, and FaaS, and give two real-world examples and one primary use case for each.',
        tenMark:
          'Compare IaaS, PaaS, SaaS, FaaS, and XaaS (DBaaS, DaaS, SECaaS, AIaaS) with examples and the full 7-layer Responsibility Matrix. Explain Serverless Computing in depth: event-driven execution, scale-to-zero, billing formula, Cold Start challenge, and when to use vs. avoid Serverless.',
        keywords: ['IaaS', 'PaaS', 'SaaS', 'FaaS', 'XaaS', 'Scale-to-Zero', 'Cold Start', 'Responsibility Matrix']
      },
      mcq: {
        question: 'In which cloud service model does the customer have control over the operating system installation and network firewall rules?',
        options: [
          'Software as a Service (SaaS)',
          'Platform as a Service (PaaS)',
          'Infrastructure as a Service (IaaS)',
          'Function as a Service (FaaS)'
        ],
        correct: 2,
        explanation: 'Directly from Unit 3 MCQ 3: In IaaS, the provider manages hardware and hypervisor, while the customer installs and manages the Operating System, firewall rules, runtime, and applications.'
      }
    },
    {
      id: 'u3-deployment-models',
      eli5: '<strong>Public Cloud</strong> is a big public playground anyone can play in. <strong>Private Cloud</strong> is your own fenced backyard. <strong>Hybrid Cloud</strong> is using your backyard for secret toys and the public park when all your friends come over. <strong>Community Cloud</strong> is a playground shared only by schools in your neighborhood.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=Public+Private+Hybrid+Community+Multi+Cloud+Deployment+Models' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=Cloud+Deployment+Models+Public+Private+Hybrid+Community+in+Hindi' },
        { lang: 'Docs', label: 'NIST Cloud Definition', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' }
      ],
      title: '5. Cloud Deployment Models & Multi-Cloud Strategies',
      source: 'Unit 3.pdf (Slides 25–33)',
      highYield: true,
      beginner:
        'While Service Models answer <em>"What are you renting?"</em>, Deployment Models answer <em>"Who owns the cloud and who shares it?"</em> There are four classic models, <strong>Public, Private, Hybrid, Community</strong>, plus modern <strong>Multi-Cloud</strong> strategies.',
      analogy:
        '<strong>Housing Analogy:</strong><br>• <strong>Public Cloud:</strong> Apartment hotel (shared building, pay per night, instant room).<br>• <strong>Private Cloud:</strong> Buying/leasing a private villa (maximum privacy &amp; custom locks, high cost).<br>• <strong>Hybrid Cloud:</strong> Keeping your safe-deposit vault at home while hosting your party at a rented banquet hall (cloud bursting).<br>• <strong>Community Cloud:</strong> A gated medical campus shared by 5 hospitals with identical HIPAA compliance rules.<br>• <strong>Multi-Cloud:</strong> Keeping accounts at three different banks so no single bank failure or fee hike traps you.',
      definition:
        '<strong>Cloud Deployment Models:</strong> Classifications of cloud environments based on ownership, tenancy, access boundaries, and infrastructure location: Public, Private, Hybrid, Community, and Multi-Cloud.',
      technical: `
        <div class="table-wrap"><table>
          <thead><tr><th>Feature</th><th>Public Cloud</th><th>Private Cloud</th><th>Hybrid Cloud</th><th>Community Cloud</th></tr></thead>
          <tbody>
            <tr><td><strong>Tenancy</strong></td><td>Multi-tenant</td><td>Single-tenant</td><td>Mixed (Public + Private)</td><td>Dedicated org group</td></tr>
            <tr><td><strong>Cost Model</strong></td><td>Low / OpEx</td><td>High / CapEx + OpEx</td><td>Moderate</td><td>Shared among members</td></tr>
            <tr><td><strong>Security Level</strong></td><td>Standard</td><td>High / Custom (GDPR, HIPAA)</td><td>Dynamic</td><td>High (Industry standard)</td></tr>
            <tr><td><strong>Scalability</strong></td><td>Virtually Unlimited</td><td>Limited by hardware</td><td>Highly Scalable (Cloud Bursting)</td><td>Moderately Scalable</td></tr>
            <tr><td><strong>Maintenance</strong></td><td>Provider Managed</td><td>Internal IT Managed</td><td>Shared Responsibility</td><td>Shared or Provider</td></tr>
            <tr><td><strong>Examples</strong></td><td>AWS, Azure, GCP</td><td>OpenStack, VMware Cloud Foundation, Azure Stack</td><td>AWS Outposts, Azure Arc, Google Anthos</td><td>AWS GovCloud, Healthcare Consortiums</td></tr>
          </tbody>
        </table></div>
        <h4>Multi-Cloud Strategy (Using Multiple Public CSPs)</h4>
        <ul>
          <li><strong>Motivations:</strong> (1) <em>Avoiding Vendor Lock-In</em>, (2) <em>Best-of-Breed Services</em> (e.g., GCP for BigQuery/AI, AWS for EC2, Azure for Windows/AD), (3) <em>High Availability &amp; DR</em> (failover across providers), (4) <em>Geographic Compliance</em> (data sovereignty).</li>
          <li><strong>Challenges:</strong> Management complexity (needs Terraform, Kubernetes, Prometheus), cross-cloud IT skill gaps, and <strong>egress data transfer fees</strong> between providers.</li>
        </ul>
      `,
      diagramId: 'diag-deployment-models',
      memoryTrick:
        '<strong>"P-P-H-C-M" + Multi-Cloud "V-B-H-G":</strong><br>• Deployment Models: <em>Public, Private, Hybrid, Community, Multi-Cloud</em>.<br>• Multi-Cloud Motivations ("<strong>V</strong>ery <strong>B</strong>ig <strong>H</strong>igh <strong>G</strong>oals"): <strong>V</strong>endor lock-in avoidance, <strong>B</strong>est-of-breed, <strong>H</strong>igh availability, <strong>G</strong>eographic compliance.',
      mistakes:
        'Confusing <strong>Hybrid Cloud</strong> (Public + Private working together via orchestration/VPN) with <strong>Multi-Cloud</strong> (2 or more <em>Public</em> clouds like AWS + GCP). Also, a hospital consortium is <em>Community Cloud</em>, not Private Cloud.',
      exam: {
        twoMark:
          'A <strong>Hybrid Cloud</strong> combines a private cloud and a public cloud with workload mobility (cloud bursting), whereas <strong>Multi-Cloud</strong> is the strategy of deploying workloads across multiple distinct public cloud providers (e.g., AWS + GCP) to avoid vendor lock-in and leverage best-of-breed services.',
        fiveMark:
          'Compare Public, Private, Hybrid, and Community clouds across Tenancy, Cost, Security, Scalability, Maintenance, and Real-World Examples.',
        tenMark:
          'Explain all four NIST/standard deployment models (Public, Private, Hybrid, Community) with pros, cons, and technologies (OpenStack, AWS Outposts, GovCloud), plus a dedicated section on Multi-Cloud Strategy covering its 4 motivations and 3 major challenges.',
        keywords: ['Multi-tenant', 'Single-tenant', 'Cloud Bursting', 'Community Cloud', 'Vendor Lock-In', 'Best-of-Breed', 'Egress Fees']
      },
      mcq: {
        question: 'A hospital consortium sharing a specialized cloud datacenter for HIPAA-compliant research is an example of which deployment model?',
        options: ['Public Cloud', 'Private Cloud', 'Community Cloud', 'Multi-Cloud'],
        correct: 2,
        explanation: 'Directly from Unit 3 MCQ 4: Multiple organizations sharing common security, regulatory (HIPAA), and compliance goals share a Community Cloud.'
      }
    },
    {
      id: 'u3-platforms-cases',
      diagramId: 'diag-case-studies-u3',
      eli5: 'Big cloud companies like <strong>AWS, Azure, and Google Cloud</strong> rent out millions of supercomputers. <strong>Netflix</strong> uses AWS to stream movies to the whole world without crashing, and <strong>Spotify</strong> uses Google Cloud to guess which songs you will love next.',
      links: [
        { lang: 'English', label: 'Watch Video (English)', url: 'https://www.youtube.com/results?search_query=AWS+vs+Azure+vs+GCP+Netflix+Chaos+Monkey+Spotify+BigQuery+Case+Study' },
        { lang: 'Hindi', label: 'Watch in Hindi (हिंदी)', url: 'https://www.youtube.com/results?search_query=AWS+Azure+GCP+Cloud+Platforms+Netflix+Case+Study+in+Hindi' },
        { lang: 'Docs', label: 'Google BigQuery Docs', url: 'https://cloud.google.com/bigquery/docs/introduction' }
      ],
      title: '6. Popular Cloud Platforms & Real-World Case Studies (Netflix & Spotify)',
      source: 'Unit 3.pdf (Slides 34–37, 46)',
      highYield: false,
      beginner:
        'Major Cloud Service Providers (CSPs) dominate different strengths: <strong>AWS</strong> (broadest ecosystem), <strong>Microsoft Azure</strong> (enterprise Windows/AD integration), <strong>Google Cloud Platform</strong> (Kubernetes/GKE, BigQuery, Vertex AI), and <strong>IBM Cloud / OCI</strong> (enterprise databases &amp; bare metal).',
      analogy:
        '<strong>Supermarket vs. Specialty Stores:</strong> AWS is the massive hypermarket with every tool imaginable; Azure is deeply wired into Microsoft\'s corporate office suite; GCP is the AI &amp; data-analytics lab.',
      definition:
        '<strong>Chaos Engineering (Netflix Chaos Monkey):</strong> Deliberately injecting controlled failures (e.g., randomly terminating production EC2 instances) to verify that distributed cloud systems self-heal without user impact.',
      technical: `
        <h4>Case Study 1: Netflix on AWS</h4>
        <ul>
          <li><strong>Problem:</strong> Stream video to 200M+ global users without buffering or datacenter crashes.</li>
          <li><strong>Architecture:</strong> <strong>Amazon EC2</strong> runs thousands of microservices (login, billing, search, recommendations); <strong>Amazon S3</strong> stores petabytes of master video files; <strong>Chaos Monkey</strong> randomly terminates EC2 instances in production to enforce self-healing resilience.</li>
        </ul>
        <h4>Case Study 2: Spotify on Google Cloud Platform (GCP)</h4>
        <ul>
          <li><strong>Scenario:</strong> Migrated core data pipelines from on-premise clusters to GCP.</li>
          <li><strong>Pipeline:</strong> <code>Spotify Music Streams → Google Cloud / BigQuery → Data Analysis → ML Models → Personalized Playlists (Discover Weekly)</code>. Cut query response times from hours to seconds.</li>
        </ul>
      `,
      memoryTrick:
        '<strong>Netflix = EC2 + S3 + Chaos Monkey (AWS)</strong>; <strong>Spotify = BigQuery + Discover Weekly (GCP)</strong>.',
      mistakes:
        'Mixing up which provider each case study used: Netflix famously pioneered microservices &amp; Chaos Engineering on <strong>AWS</strong>, while Spotify migrated its big data analytics to <strong>GCP</strong>.',
      exam: {
        twoMark:
          'Netflix uses AWS EC2 for microservices, S3 for petabyte video storage, and Chaos Monkey for resilience testing; Spotify uses GCP BigQuery to analyze billions of daily streams in seconds for ML-driven playlists like Discover Weekly.',
        fiveMark:
          'Compare the four major CSPs (AWS, Azure, GCP, IBM/OCI) by core strengths, and summarize how Netflix (AWS) and Spotify (GCP) leverage cloud architecture.',
        tenMark:
          'Design a cloud architecture for a healthcare appointment booking platform (Unit 3 Hands-on Activity): justify IaaS vs. PaaS vs. FaaS per component, select Public vs. Hybrid Cloud for HIPAA/patient data, and trace a client request through API Gateway → Backend Services → Database.',
        keywords: ['AWS', 'Microsoft Azure', 'GCP', 'Chaos Monkey', 'BigQuery', 'Microservices']
      }
    }
  ]
};
