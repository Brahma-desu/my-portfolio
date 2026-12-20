export const personalInfo = {
  name: "Desu Bramhendra",
  location: "Hyderabad, Telangana, India",
  Phone: "9381646025",
  email: "desubramha99@gmail.com",
  github: "https://github.com/Brahma-desu",
  linkedin: "https://www.linkedin.com/in/desu-bramhendra-564604201/",
};

export const workExperience = [
  {
    company: "Frontend Arts",
    location: "Remote",
    position: "Software Engineer",
    period: "Oct 2024 - Sep 2026",
    achievements: [
      "Engineered and deployed Apex triggers and classes using a trigger-handler framework to enforce complex business logic across Sales and Service Cloud, achieving 88% code coverage and zero post-deployment defects.",
      "Optimized SOQL/SOSL queries and application logic, improving data retrieval performance by 35%.",
      "Designed a role-based security model using Permission Sets, Sharing Rules, and OWD configurations to ensure sensitive commission data was accessible only to authorized managers.",
      "Utilized Apache Solr for efficient search indexing and advanced filtering in high-traffic modules.",
      "Implemented REST API integrations to enable reliable data exchange between Salesforce and external systems.",
      "Automated business processes using Salesforce Flow Builder, reducing manual effort by 40% and improving workflow efficiency.",
      "Collaborated with cross-functional teams to analyze requirements, develop CRM solutions, perform testing, and deliver features within project timelines.",
    ],
  },
  {
    company: "PRABODH TECHNOLOGIES LLP",
    location: "Hyderabad, India",
    position: "Associate Software Engineer",
    period: "Mar 2022 - Sep 2024",
    achievements: [
      "Designed and implemented custom objects, fields, relationships, and page layouts to support business process automation across client projects.",
      "Developed asynchronous Apex solutions using Batch Apex and Queueable Apex to process large-scale data operations (1M+ records) efficiently.",
      "Implemented automation frameworks using Flow Builder, Validation Rules, and Approval Processes, improving operational efficiency by 30% across multiple client engagements.",
      "Performed large-volume data migration and bulk operations using Data Loader and optimized data handling processes with zero data loss.",
      "Supported deployment lifecycle activities using Change Sets, Git, and version control best practices, ensuring zero production downtime across release cycles.",
      "Worked closely with QA teams to reduce production defects by 15% through improved testing and code review practices."
    ],
  },
];

export const education = [
  {
    institution: "Sri Krishnadevaraya University",
    location: "Anantapur, Andhra Pradesh",
    degree: "Bachelor of Science in Computer Science",
    period: "2021 - 2022",
    achievements: [
      "Achieved 65 percent in (B.S.C. Computer Science) degree examinations.",
      //"Organized multiple technical workshops and events",
    ],
  },
];
export const skills = {
  programmingLanguages: [
    "Apex",
    "Lightning Web Component(LWC)",
    "JavaScript",
    "HTML"
  ],
  salesforcePlatform: [
    "Sales Cloud",
    "Service Cloud",
    "Triggers",
    "SOQL",
    "SOSL",
    "SLDS",
    "Flow Builder",
    "Validation Rules",
    "Reports & Dashboards"
  ],
  security: ["OWD", "Profile", "Sharing Rules", "Field-Level Security", "Record-Level Security", "Role Hierarchy"],
  apexAndAutomation: ["Batch Apex", "Queueable Apex", "Platform Events", "Flow Builder", "Approval Processes"],
  integrationAndApis: ["REST API", "OAuth2.0", "Named Credentials", "Third-Party Integration"],
  toolsAndServices: [
    "Salesforce CLI",
    "Change Sets",
    "Postman",
    "Git and GitHub",
    "Agile",
    "Scrum"
    "Azure DevOps",
    "Jira"
  ],
};

export const projects = [
  {
    title: "ShoreIntel– Corporate Client Acquisition",
    //github: "https://github.com/rishikesh2003/Prodigi",
    description: [
      "Configured Salesforce Sales Cloud to manage the end-to-end sales lifecycle, streamlining lead generation, qualification, and opportunity management.",
      "Implemented Lead Conversion to transform qualified leads into Accounts, Contacts, and Opportunities, improving sales process efficiency by 25%."
      "Developed Salesforce Flows to automate lead follow-ups, sales activities, and email notifications, reducing manual tasks by 30%.",
      "Configured Lead Assignment Rules, Email-to-Case, and Validation Rules to automate lead distribution, manage customer inquiries, and maintain data accuracy.",
      "Created custom Reports and Dashboards to track lead conversion, opportunity pipeline, and sales performance, providing centralized visibility into key sales metrics.",
      "Improved sales team efficiency by centralizing customer information, reducing manual activities, and providing better visibility into the sales pipeline."
    ],
  },
  {
    title: "Interior Design & Custom Furniture Sales",
    //github: "https://github.com/rishikesh2003/mental-aarog",
    description: [
      "Developed a Salesforce CRM solution using custom objects, Apex, Batch Apex, Flow, Opportunities, validation rules, and role-based security to manage project tracking and sales operations.",
      "Designed custom Lead and Opportunity processes with project phases, dynamic Lead Sources, product selection, stage-specific milestones, probabilities, and conditional document requirements.",
      "Engineered a Batch Apex commission engine to automatically calculate milestone-based commission payouts for Sales Executives and Technical Designers.",
      "Implemented mandatory document validation and real-time alerts to prevent Opportunity stage progression until required documents were submitted.",
      "Optimized backend problems to improve load times and data-fetching efficiency.",
      "Configured role-based access using Field-Level Security, OWD, Sharing Rules, and user roles to protect sensitive commission information.",
      "Created dashboards providing leadership with real-time visibility into sales performance, pipeline health, and project progress.",
    ],
  },
  {
    title: "Bluboy- Case Management and Service Automation",
    //github: "https://github.com/rishikesh2003/mental-aarog",
    description: [
      "Designed Salesforce Case Management using Email-to-Case, Auto-Response Rules, Assignment Rules, and Escalation Rules to improve customer support operations.",
      "Integrated Twilio CTI for automatic call logging, screen-pop functionality, and instant Case creation.",
      "Developed custom objects and Apex logic to track Case SLAs and call activity in real time.",
      "Built LWC components to improve support-agent productivity and streamline case-handling workflows.",
      "Improved case resolution efficiency by 40%, reduced average response time from 4 hours to 1.5 hours, and reduced SLA violations by 50%.",
      "Built dashboards and reports to monitor case performance, SLA compliance, and support team productivity."
    ],
  },
];

export const awards = [
  {
    name: "IEEE YESIST12 Hackathon",
    issuer: "IEEE",
    date: "Sep 2022",
    type: "International",
    position: "Second Place",
  },
  {
    name: "Prodigi Cognizant Hackathon",
    issuer: "Cognizant",
    date: "Feb 2023",
    type: "National",
    position: "Second Runner-up",
  },
  {
    name: "Cisco Thingqbator Hackathon",
    issuer: "Cisco",
    date: "Jan 2023",
    type: "National",
    position: "First Runner-up",
  },
  {
    name: "Innovators Day",
    issuer: "Sri Manakula Vinayagar Engineering College, Pondicherry",
    date: "Sep 2022",
    type: "National",
    position: "First Prize",
  },
  {
    name: "KG Hackfest'22",
    issuer: "KGiSL Institute of Technology, Coimbatore",
    date: "Sep 2022",
    type: "National",
    position: "Second Prize",
  },
  {
    name: "Innohacks'22",
    issuer: "Innogeeks, KIET Group of Institutions, New Delhi",
    date: "May 2022",
    type: "National",
    position: "Second Runner-up",
  },
  {
    name: "Hack @ SKCET",
    issuer: "Hackclub SKCET, SKCET, Coimbatore",
    date: "Feb 2022",
    type: "National",
    position: "Most Impactful Hack",
  },
];
