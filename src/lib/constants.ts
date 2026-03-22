import { Briefcase, BarChart3, ShieldCheck, CloudCog, Factory, Hospital, Landmark, ShoppingCart, Code, Rocket, Target } from 'lucide-react';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact Us' },
];

export const SERVICES = [
  {
    title: 'Digital Transformation',
    description: 'Modernize your business with our comprehensive digital transformation services, from strategy to implementation.',
    icon: Rocket,
    details: 'We help you leverage cutting-edge technologies like AI, IoT, and cloud computing to reinvent your business models, streamline operations, and enhance customer experiences. Our roadmap ensures a smooth transition with measurable ROI.'
  },
  {
    title: 'Management Consulting',
    description: 'Optimize your organizational strategy, processes, and performance with our expert management consulting.',
    icon: Briefcase,
    details: 'Our consultants work with you to identify challenges and opportunities, developing data-driven strategies for growth, efficiency, and market leadership. We specialize in change management and operational excellence.'
  },
  {
    title: 'Cybersecurity Solutions',
    description: 'Protect your digital assets with our robust, multi-layered cybersecurity services and threat intelligence.',
    icon: ShieldCheck,
    details: 'From risk assessment and compliance to 24/7 monitoring and incident response, we provide end-to-end security solutions to safeguard your data, infrastructure, and reputation against evolving cyber threats.'
  },
  {
    title: 'Cloud & Infrastructure',
    description: 'Build, manage, and optimize your cloud infrastructure for scalability, performance, and cost-efficiency.',
    icon: CloudCog,
    details: 'We are experts in AWS, Azure, and Google Cloud. Our services include cloud migration, managed services, DevOps automation, and FinOps to ensure your cloud environment is secure, resilient, and optimized.'
  },
  {
    title: 'Data & Analytics',
    description: 'Unlock the power of your data with our advanced analytics, business intelligence, and data management solutions.',
    icon: BarChart3,
    details: 'We transform raw data into actionable insights. Our team helps you implement modern data platforms, BI dashboards, and machine learning models to drive informed decision-making across your organization.'
  },
  {
    title: 'Custom Software Development',
    description: 'Create bespoke software solutions tailored to your unique business needs and strategic objectives.',
    icon: Code,
    details: 'Our agile development teams build scalable, high-quality web and mobile applications. We cover the full lifecycle from UI/UX design and development to testing and ongoing support.'
  }
];

export const INDUSTRIES = [
  { name: 'Financial Services', icon: Landmark, description: "Secure, compliant, and innovative solutions for the finance sector." },
  { name: 'Healthcare', icon: Hospital, description: "Transforming patient care with digital health and data-driven insights." },
  { name: 'Manufacturing', icon: Factory, description: "Smart factory solutions and supply chain optimization for Industry 4.0." },
  { name: 'Retail & E-commerce', icon: ShoppingCart, description: "Enhancing customer experience and operational efficiency for retailers." },
  { name: 'Public Sector', icon: Briefcase, description: "Modernizing government services for enhanced citizen engagement." },
  { name: 'Technology & Media', icon: Rocket, description: "Driving innovation and growth in the fast-paced tech and media landscape." }
];

export const CASE_STUDIES = [
    {
      id: 1,
      title: 'Digital Overhaul for a Leading Financial Institution',
      category: 'Financial Services',
      imageUrlId: 'case-study-1',
      summary: 'Implemented a cloud-native platform, improving processing speed by 300% and enhancing security posture.',
    },
    {
      id: 2,
      title: 'Supply Chain Optimization for a National Manufacturer',
      category: 'Manufacturing',
      imageUrlId: 'case-study-2',
      summary: 'Utilized IoT and AI to create a predictive logistics model, reducing shipping costs by 15% and improving delivery times.',
    },
    {
      id: 3,
      title: 'E-commerce Platform Relaunch for a Major Retailer',
      category: 'Retail & E-commerce',
      imageUrlId: 'case-study-1',
      summary: 'Redesigned and re-platformed a high-traffic e-commerce site, resulting in a 40% increase in conversion rates.',
    },
    {
      id: 4,
      title: 'Digital Patient Records System for a Healthcare Provider',
      category: 'Healthcare',
      imageUrlId: 'case-study-3',
      summary: 'Developed a secure, compliant electronic health record (EHR) system, improving data accessibility for clinicians.',
    },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Eleanor Vance',
    title: 'Chief Executive Officer',
    imageUrlId: 'leadership-1',
    bio: 'With over 20 years of experience in the tech industry, Eleanor drives the strategic vision of Apex Solutions, focusing on innovation and client success.'
  },
  {
    name: 'Marcus Thorne',
    title: 'Chief Technology Officer',
    imageUrlId: 'leadership-2',
    bio: 'Marcus leads our technology strategy, ensuring we leverage cutting-edge solutions to solve complex business challenges for our clients.'
  },
  {
    name: 'Isabelle Chen',
    title: 'Chief Operating Officer',
    imageUrlId: 'leadership-3',
    bio: 'Isabelle oversees operational excellence, ensuring seamless project delivery and maintaining the high standards our clients expect.'
  }
];

export const JOB_OPENINGS = [
  {
    id: 'sr-cloud-engineer',
    title: 'Senior Cloud Engineer',
    location: 'Sydney, Full-time',
    description: 'We are seeking an experienced Senior Cloud Engineer to design, implement, and maintain our clients\' cloud infrastructure. You will work with AWS, Azure, and GCP to build scalable and resilient solutions.',
    responsibilities: [
      'Design and deploy cloud architectures.',
      'Automate infrastructure with Terraform and Ansible.',
      'Ensure security and compliance of cloud environments.',
      'Mentor junior engineers.'
    ],
    qualifications: [
      '5+ years of experience in a cloud engineering role.',
      'Expertise in at least one major cloud provider (AWS, Azure, GCP).',
      'Strong scripting skills (Python, Bash).',
      'Experience with CI/CD pipelines.'
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    location: 'Melbourne, Full-time',
    description: 'We are looking for a Data Analyst to turn data into information, information into insight, and insight into business decisions. You will work on a variety of projects for clients across different industries.',
    responsibilities: [
      'Interpret data, analyze results using statistical techniques.',
      'Develop and implement databases, data collection systems, data analytics and other strategies that optimize statistical efficiency and quality.',
      'Acquire data from primary or secondary data sources and maintain databases/data systems.',
      'Create visualizations and reports for stakeholders.'
    ],
    qualifications: [
      '2+ years of experience as a Data Analyst.',
      'Strong knowledge of and experience with reporting packages (Business Objects etc), databases (SQL etc), programming (XML, Javascript, or ETL frameworks).',
      'Knowledge of statistics and experience using statistical packages for analyzing datasets (Excel, SPSS, SAS etc).',
      'Strong analytical skills with the ability to collect, organize, analyze, and disseminate significant amounts of information with attention to detail and accuracy.'
    ]
  }
];
