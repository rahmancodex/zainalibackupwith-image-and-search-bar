import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Download, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const CV = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Print Button */}
          <div className="flex justify-end print:hidden">
            <Button onClick={handlePrint} className="glow-border">
              <Download className="mr-2 h-4 w-4" />
              Download CV (PDF)
            </Button>
          </div>

          {/* CV Content */}
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 space-y-8 print:border-0 print:shadow-none">
            {/* Header */}
            <header className="text-center space-y-4 pb-6 border-b border-border">
              <h1 className="text-4xl md:text-5xl font-bold">ZAIN ALI</h1>
              <p className="text-xl text-primary font-semibold">Cyber Security Expert</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>contact@zainali.tech</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+92 300 1234567</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Islamabad, Pakistan</span>
                </div>
              </div>
              <div className="flex justify-center gap-4 pt-2">
                <a href="https://linkedin.com/in/zainali" className="text-primary hover:underline text-sm flex items-center gap-1">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a href="https://github.com/zainali" className="text-primary hover:underline text-sm flex items-center gap-1">
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </header>

            {/* Profile Summary */}
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">Profile Summary</h2>
              <p className="text-muted-foreground leading-relaxed">
                Experienced Cyber Security Expert with 5+ years of professional experience in ethical hacking, penetration testing, and security operations. Proven track record of identifying and remediating critical vulnerabilities in enterprise environments. Specialized in cloud security, web application security, and threat detection. Passionate about building secure systems and training teams on security best practices.
              </p>
            </section>

            {/* Key Skills */}
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">Key Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Penetration Testing & Ethical Hacking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Vulnerability Assessment & Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Web Application Security (OWASP)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Cloud Security (AWS, Azure)</span>
                  </li>
                </ul>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>SOC Operations & SIEM</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Incident Response & Digital Forensics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Python, Bash, PowerShell</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">▸</span>
                    <span>Security Architecture & Zero-Trust</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Experience */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">Professional Experience</h2>
              
              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-lg">Cyber Security Consultant</h3>
                  <p className="text-sm text-muted-foreground">TechFortify Pvt Ltd | 2022 – Present</p>
                </div>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Lead enterprise security assessments and penetration testing engagements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Provide cloud security consulting for AWS and Azure environments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Train in-house security teams on secure development and incident response</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-lg">Penetration Tester</h3>
                  <p className="text-sm text-muted-foreground">SecurePath Solutions | 2020 – 2022</p>
                </div>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Conducted 30+ web application and network penetration tests</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Developed Python automation scripts for security testing workflows</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-lg">SOC Analyst</h3>
                  <p className="text-sm text-muted-foreground">VisionX Labs | 2019 – 2020</p>
                </div>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Monitored and analyzed security events using Splunk and QRadar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Performed incident triage and malware analysis</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">Education</h2>
              <div>
                <h3 className="font-bold">Bachelor of Science in Cyber Security</h3>
                <p className="text-sm text-muted-foreground">
                  National University of Cyber & Digital Sciences | Graduated 2019
                </p>
              </div>
            </section>

            {/* Certifications */}
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-primary">Certifications</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">▸</span>
                  <span>Certified Ethical Hacker (CEH)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">▸</span>
                  <span>CompTIA Security+</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">▸</span>
                  <span>PNPT (Practical Network Penetration Tester)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">▸</span>
                  <span>AWS Certified Security – Specialty</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">▸</span>
                  <span>Google Cybersecurity Professional Certificate</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            background: white !important;
          }
          body::before {
            display: none !important;
          }
          nav, footer, .print\\:hidden {
            display: none !important;
          }
          .container {
            max-width: 100% !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </Layout>
  );
};

export default CV;
