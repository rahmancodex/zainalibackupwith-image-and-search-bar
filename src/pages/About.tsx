import Layout from "@/components/Layout";
import { Shield, Target, Users } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold glow-text">About Me</h1>
            <p className="text-xl text-muted-foreground">
              Cyber Security Professional | Ethical Hacker | Security Advocate
            </p>
          </div>

          {/* Who I Am */}
          <section className="card-cyber p-8 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold">Who I Am</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              I'm a dedicated Cyber Security Expert with over 5 years of experience protecting businesses from digital threats. My journey in cybersecurity began with a fascination for understanding how systems work and, more importantly, how they can be exploited and protected.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Throughout my career, I've had the privilege of working with companies across various industries including fintech, e-commerce, and SaaS. From startups to enterprises, I've helped organizations identify vulnerabilities before malicious actors could exploit them.
            </p>
          </section>

          {/* What I Do */}
          <section className="card-cyber p-8 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold">What I Do</h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="text-foreground font-semibold mb-2">Penetration Testing & Vulnerability Assessment</h3>
                <p className="leading-relaxed">
                  I conduct comprehensive security assessments to identify and remediate vulnerabilities before they become critical threats. My testing methodology covers web applications, networks, APIs, and cloud infrastructure.
                </p>
              </div>
              <div>
                <h3 className="text-foreground font-semibold mb-2">Security Architecture & Consultation</h3>
                <p className="leading-relaxed">
                  I work closely with development and operations teams to design and implement secure architectures. From zero-trust principles to cloud security best practices, I ensure security is built into every layer.
                </p>
              </div>
              <div>
                <h3 className="text-foreground font-semibold mb-2">Incident Response & Threat Hunting</h3>
                <p className="leading-relaxed">
                  When security incidents occur, rapid response is critical. I provide incident response services and proactive threat hunting to identify and neutralize threats before they cause damage.
                </p>
              </div>
            </div>
          </section>

          {/* My Approach */}
          <section className="card-cyber p-8 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold">My Approach to Cyber Security</h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                Security isn't just about tools and technology—it's about people, processes, and continuous improvement. My approach focuses on:
              </p>
              <ul className="space-y-3 ml-6">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span><strong className="text-foreground">Proactive Defense:</strong> Identifying and addressing vulnerabilities before they're exploited</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span><strong className="text-foreground">Clear Communication:</strong> Translating complex security issues into actionable insights for stakeholders</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span><strong className="text-foreground">Continuous Learning:</strong> Staying ahead of emerging threats and evolving attack techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span><strong className="text-foreground">Knowledge Sharing:</strong> Training and mentoring teams to build a security-first culture</span>
                </li>
              </ul>
              <p className="leading-relaxed pt-4">
                I'm passionate about writing detailed security reports, conducting security awareness training, and mentoring junior security professionals. I believe that building a strong security posture requires both technical expertise and effective collaboration.
              </p>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default About;
