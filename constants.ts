import { Project, Skill, Education, Certificate } from './types';

export const PERSONAL_INFO = {
  name: "Tanuku Naga Venkata Surya Pavan",
  title: "Aspiring Cloud Engineer",
  email: "tanukusuryapavan@gmail.com",
  phone: "6305378776",
  location: "Hyderabad, Telangana",
  linkedin: "https://linkedin.com/in/tnvs-pavan", // Updated Placeholder
  objective: "Aspiring Cloud Engineer with a strong passion for AWS cloud computing, infrastructure automation, and scalable solution design. Skilled in AWS services, cloud architecture fundamentals, and deployment practices. Seeking an entry-level role to apply my expertise in building secure, efficient, and reliable cloud-based solutions."
};

export const SKILLS: Skill[] = [
  {
    category: "Programming Languages",
    technologies: ["Python", "C++", "HTML", "CSS", "JavaScript"]
  },
  {
    category: "Cloud Technologies",
    technologies: ["AWS (S3, EC2, IAM, VPC, RDS)", "CloudWatch", "Load Balancing", "Auto-Scaling"]
  },
  {
    category: "Databases",
    technologies: ["MySQL"]
  },
  {
    category: "Developer Tools",
    technologies: ["VS Code", "Git", "GitHub"]
  },
  {
    category: "Frameworks & Libraries",
    technologies: ["Django", "Beautiful Soup"]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Price Comparison Website",
    technologies: "Webscraping, Python, Django, MySQL",
    description: "Developed a dynamic price comparison platform utilizing real-time web scraping with Beautiful Soup in Python to aggregate product data from multiple e-commerce sites. Designed secure MySQL database structures for user management and wishlist functionality, and implemented a responsive frontend.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
    date: "11/2023 – 03/2024"
  },
  {
    title: "AWS Cloud Deployment Project",
    technologies: "AWS EC2, S3, RDS, CloudWatch",
    description: "Deployed a scalable web application using EC2, S3, and RDS. Configured load balancing and auto-scaling for high availability, and implemented monitoring with CloudWatch to ensure robust performance and reliability.",
    imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
    date: "04/2025 – 07/2025" // Note: Future date from resume
  }
];

export const EDUCATION_DATA: Education[] = [
    {
        degree: "Computer Science and Technology",
        institution: "Sasi Institute of Technology and Engineering",
        period: "2020 – 2024",
        location: "Tadepalligudem",
        cgpa: "6.5"
    },
    {
        degree: "Intermediate MPC",
        institution: "Narayana Junior College",
        period: "2018 – 2020",
        location: "Tanuku",
        cgpa: "6.25"
    },
    {
        degree: "SSC",
        institution: "ZPHS Boys School",
        period: "2017 – 2018",
        location: "Tanuku",
        cgpa: "7.25"
    }
];

export const CERTIFICATIONS: Certificate[] = [
    { name: "Juniper Cloud Virtual Internship", issuer: "AICTE-Eduskills" },
    { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services" }
];