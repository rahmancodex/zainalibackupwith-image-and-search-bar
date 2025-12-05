import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Banking Infrastructure Penetration Test",
      role: "Lead Penetration Tester",
      tools: ["Burp Suite", "Metasploit", "Nmap", "Nessus"],
      description:
        "Conducted a comprehensive full-scope external and internal penetration test for a leading banking institution. The assessment covered network infrastructure, web applications, and internal systems.",
      details: [
        "Identified critical vulnerabilities including Remote Code Execution (RCE), SQL Injection, and exposed S3 buckets",
        "Discovered weak password policies and insecure authentication mechanisms",
        "Provided detailed remediation guidance for each finding",
      ],
      outcome: "Helped reduce critical vulnerabilities by 60% within 3 months",
      category: "Penetration Testing",
    },
    {
      title: "E-Commerce Web Application Security Audit",
      role: "Application Security Engineer",
      tools: ["Burp Suite", "OWASP ZAP", "Python"],
      description:
        "Performed a thorough security audit of a high-traffic e-commerce platform handling over 100,000 active users. Focused on authentication, authorization, and payment processing security.",
      details: [
        "Identified and demonstrated CSRF vulnerabilities in critical transaction flows",
        "Found multiple XSS injection points that could lead to session hijacking",
        "Discovered IDOR vulnerabilities allowing unauthorized access to user data",
      ],
      outcome: "Secured 100K+ user accounts and prevented potential data breaches",
      category: "Application Security",
    },
    {
      title: "SOC Monitoring & SIEM Dashboard Implementation",
      role: "SOC Engineer",
      tools: ["Python", "Splunk", "ELK Stack"],
      description:
        "Designed and implemented a comprehensive Security Operations Center (SOC) monitoring solution for a SaaS company. Built custom alert rules, dashboards, and automated response workflows.",
      details: [
        "Developed custom correlation rules for detecting advanced persistent threats",
        "Created real-time dashboards for security event visualization",
        "Implemented automated log collection from 50+ sources",
      ],
      outcome: "Reduced Mean Time to Detect (MTTD) by approximately 40%",
      category: "SOC & Monitoring",
    },
    {
      title: "AWS Cloud Security Hardening",
      role: "Cloud Security Specialist",
      tools: ["AWS", "CloudTrail", "GuardDuty", "Terraform"],
      description:
        "Led a comprehensive security hardening project for a company's AWS infrastructure. Implemented security best practices across compute, storage, and networking layers.",
      details: [
        "Hardened IAM policies following least-privilege principles",
        "Configured CloudTrail for comprehensive audit logging",
        "Implemented GuardDuty for threat detection",
        "Enhanced encryption strategies for data at rest and in transit",
        "Designed automated backup and disaster recovery procedures",
      ],
      outcome: "Achieved 95% compliance with AWS Security Best Practices",
      category: "Cloud Security",
    },
    {
      title: "Internal Phishing Simulation Campaign",
      role: "Red Team Member",
      tools: ["GoPhish", "Social Engineering Toolkit", "Python"],
      description:
        "Designed and executed a company-wide phishing simulation campaign to assess and improve employee security awareness. Created realistic phishing scenarios targeting different departments.",
      details: [
        "Crafted targeted phishing emails mimicking real-world threats",
        "Tracked click rates, credential submission, and reporting behavior",
        "Conducted follow-up training sessions for vulnerable groups",
      ],
      outcome: "Improved employee awareness, reducing click rates by 65% over 6 months",
      category: "Social Engineering",
    },
    {
      title: "Zero-Trust Access for Internal Tools",
      role: "Security Architect",
      tools: ["SSO", "MFA", "OAuth2", "Okta"],
      description:
        "Designed and implemented a zero-trust authentication model for internal business applications. Replaced legacy VPN access with modern identity-aware proxy solution.",
      details: [
        "Implemented single sign-on (SSO) across all internal applications",
        "Enforced multi-factor authentication (MFA) for all users",
        "Designed contextual access policies based on device posture and location",
        "Integrated with existing identity provider (Azure AD)",
      ],
      outcome: "Eliminated 100% of VPN-related security incidents",
      category: "Identity & Access",
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold glow-text">Portfolio Projects</h1>
            <p className="text-xl text-muted-foreground">
              Real-world security projects and successful engagements
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <article key={index} className="card-cyber p-8 space-y-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold">{project.title}</h2>
                    <p className="text-primary font-semibold">{project.role}</p>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {project.category}
                  </Badge>
                </div>

                <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                <div className="space-y-2">
                  <h3 className="font-semibold text-sm uppercase tracking-wide text-primary">
                    Key Activities:
                  </h3>
                  <ul className="space-y-1">
                    {project.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">▸</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, toolIndex) => (
                    <Badge key={toolIndex} variant="secondary">
                      {tool}
                    </Badge>
                  ))}
                </div>

                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm">
                    <span className="font-semibold text-foreground">Outcome: </span>
                    <span className="text-primary">{project.outcome}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Projects;
