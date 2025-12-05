import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Shield, Search, Network, Code, Users } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Cyber Security Fundamentals",
      icon: Shield,
      skills: [
        "Threat Analysis & Assessment",
        "Encryption & Cryptography Basics",
        "Vulnerability Assessment",
        "Security Policies & Best Practices",
        "Risk Management Concepts",
        "OWASP Top 10 Awareness",
      ],
    },
    {
      title: "Digital Forensics Tools",
      icon: Search,
      skills: [
        "Autopsy",
        "FTK (Forensic Toolkit)",
        "Sleuth Kit",
        "Evidence Acquisition Techniques",
        "File System Analysis",
        "Memory Forensics Basics",
      ],
    },
    {
      title: "Networking & Protocols",
      icon: Network,
      skills: [
        "TCP/IP Fundamentals",
        "Wireshark Basics",
        "Network Troubleshooting",
        "OSI Model Understanding",
        "Firewall Concepts",
        "VPN & Secure Communications",
      ],
    },
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        "Java",
        "Python",
        "C/C++",
        "Bash Scripting",
        "SQL",
        "HTML/CSS Basics",
      ],
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        "Problem Solving",
        "Analytical Thinking",
        "Teamwork & Collaboration",
        "Communication",
        "Time Management",
        "Continuous Learning",
      ],
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold glow-text">Skills</h1>
            <p className="text-xl text-muted-foreground">
              Technical and soft skills I'm developing as a cyber security student
            </p>
          </div>

          {/* Skills Grid */}
          <div className="space-y-8">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <section key={categoryIndex} className="card-cyber p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <Icon className="h-8 w-8 text-primary" />
                    <h2 className="text-2xl font-bold">{category.title}</h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="px-4 py-2 text-sm hover:bg-primary/20 hover:border-primary/50 transition-all cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Learning Journey */}
          <section className="card-cyber p-8 text-center">
            <h3 className="text-xl font-bold mb-4">Currently Learning</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              As a student, I'm continuously expanding my knowledge through coursework, online resources, and hands-on practice. These are the areas I'm actively developing:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Penetration Testing", "Malware Analysis", "Incident Response", "Cloud Security Basics", "Security Automation"].map((item, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="px-4 py-2 text-sm border-primary/50 text-primary"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Skills;