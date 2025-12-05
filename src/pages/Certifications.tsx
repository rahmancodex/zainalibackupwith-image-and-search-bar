import Layout from "@/components/Layout";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Certifications = () => {
  const certifications = [
    {
      name: "IEEE Seminar Certificate",
      event: "Emerging Cyber Security Threats & The State of the Art",
      provider: "IEEE",
      speaker: "Featuring Dr. Fatima Hussain",
      date: "October 28, 2025",
      description:
        "Participated in an insightful seminar covering emerging cyber security threats, current state-of-the-art defense mechanisms, and future trends in the security landscape.",
      type: "Seminar",
    },
  ];

  const academicCredentials = [
    {
      name: "Diploma of Associate Engineering (DAE)",
      field: "Computer Information Technology (CIT)",
      institution: "Government College of Technology Bahawalpur",
      board: "Punjab Board of Technical Education, Lahore",
      year: "2023",
      grade: "Grade A",
      marks: "2374 / 3200",
      description:
        "Three-year diploma program covering computer hardware, software, networking, programming, and IT fundamentals.",
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold glow-text">Certifications & Credentials</h1>
            <p className="text-xl text-muted-foreground">
              Academic achievements and professional development
            </p>
          </div>

          {/* Certifications Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Award className="h-7 w-7 text-primary" />
              Certificates
            </h2>
            <div className="grid gap-6">
              {certifications.map((cert, index) => (
                <article key={index} className="card-cyber p-8 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-start gap-3">
                        <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl font-bold">{cert.name}</h3>
                          <p className="text-primary font-semibold">{cert.event}</p>
                          {cert.speaker && (
                            <p className="text-sm text-muted-foreground">{cert.speaker}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 items-start md:items-end">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{cert.date}</span>
                      </div>
                      <Badge variant="outline">{cert.type}</Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{cert.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">Issued by:</span>
                    <span className="text-primary">{cert.provider}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Academic Credentials Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Award className="h-7 w-7 text-primary" />
              Academic Credentials
            </h2>
            <div className="grid gap-6">
              {academicCredentials.map((cred, index) => (
                <article key={index} className="card-cyber p-8 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <h3 className="text-xl font-bold">{cred.name}</h3>
                      <p className="text-primary font-semibold">{cred.field}</p>
                      <p className="text-muted-foreground">{cred.institution}</p>
                      <p className="text-sm text-muted-foreground">{cred.board}</p>
                    </div>
                    <div className="flex flex-col gap-2 items-start md:items-end">
                      <Badge variant="default" className="bg-primary">
                        {cred.grade}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{cred.year}</span>
                      <Badge variant="outline" className="text-primary border-primary">
                        {cred.marks}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{cred.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Certificate Images Placeholder */}
          <section className="card-cyber p-8 space-y-6">
            <h3 className="text-xl font-bold text-center">Certificate Gallery</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="aspect-[4/3] bg-card border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Award className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">IEEE Seminar Certificate</p>
                  <p className="text-xs">(Image placeholder)</p>
                </div>
              </div>
              <div className="aspect-[4/3] bg-card border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Award className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">DAE Result Card / Diploma</p>
                  <p className="text-xs">(Image placeholder)</p>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Upload your certificate images to display them here
            </p>
          </section>

          {/* Future Goals */}
          <section className="card-cyber p-8 text-center space-y-4">
            <Award className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-xl font-bold">Working Towards More</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I am actively working towards obtaining industry certifications such as CompTIA Security+, CEH, and other relevant credentials to strengthen my professional profile and validate my skills.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Certifications;