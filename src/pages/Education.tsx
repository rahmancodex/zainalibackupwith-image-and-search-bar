import Layout from "@/components/Layout";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Education = () => {
  const education = [
    {
      degree: "BS Cyber Security & Digital Forensics",
      institution: "The Islamia University of Bahawalpur",
      department: "Department of Information & Communication Engineering",
      faculty: "Faculty of Information Technology",
      duration: "2023 – Present",
      status: "Ongoing",
      description:
        "Currently pursuing a comprehensive degree in Cyber Security and Digital Forensics, focusing on ethical hacking, penetration testing, network security, and forensic investigation techniques.",
      coursework: [
        "Network Security",
        "Digital Forensics",
        "Ethical Hacking",
        "Cryptography",
        "Information Security Management",
        "Programming Fundamentals",
      ],
      interests: [
        "Penetration Testing",
        "Malware Analysis",
        "Incident Response",
        "Cloud Security",
      ],
    },
    {
      degree: "Diploma of Associate Engineering (DAE)",
      field: "Computer Information Technology (CIT)",
      institution: "Government College of Technology Bahawalpur",
      board: "Punjab Board of Technical Education, Lahore",
      duration: "2020 – 2023",
      status: "Completed",
      grade: "Grade A",
      marks: "2374 / 3200",
      description:
        "Completed a three-year diploma program covering fundamental concepts in computer hardware, software, networking, and programming. Achieved Grade A with distinction.",
      highlights: [
        "Computer Hardware & Troubleshooting",
        "Operating Systems",
        "Database Management",
        "Web Development Basics",
        "Computer Networking",
        "Programming in C/C++",
      ],
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold glow-text">Education</h1>
            <p className="text-xl text-muted-foreground">
              My academic journey in Cyber Security & Information Technology
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            {education.map((edu, index) => (
              <article key={index} className="card-cyber p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h2 className="text-2xl font-bold">{edu.degree}</h2>
                        {edu.field && (
                          <p className="text-primary font-semibold">{edu.field}</p>
                        )}
                      </div>
                    </div>
                    <p className="text-lg text-foreground">{edu.institution}</p>
                    {edu.department && (
                      <p className="text-sm text-muted-foreground">{edu.department}</p>
                    )}
                    {edu.faculty && (
                      <p className="text-sm text-muted-foreground">{edu.faculty}</p>
                    )}
                    {edu.board && (
                      <p className="text-sm text-muted-foreground">{edu.board}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 items-start md:items-end">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">{edu.duration}</span>
                    </div>
                    <Badge variant={edu.status === "Ongoing" ? "default" : "secondary"}>
                      {edu.status}
                    </Badge>
                    {edu.grade && (
                      <Badge variant="outline" className="text-primary border-primary">
                        {edu.grade} ({edu.marks})
                      </Badge>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{edu.description}</p>

                {edu.coursework && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm uppercase tracking-wide text-primary flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Relevant Coursework
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, i) => (
                        <Badge key={i} variant="secondary">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {edu.highlights && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm uppercase tracking-wide text-primary flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Key Subjects
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, i) => (
                        <Badge key={i} variant="secondary">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {edu.interests && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-sm uppercase tracking-wide text-primary">
                      Research Interests
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {edu.interests.map((interest, i) => (
                        <Badge key={i} variant="outline" className="border-primary/50">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Academic Summary */}
          <section className="card-cyber p-8 text-center space-y-4">
            <GraduationCap className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-xl font-bold">Committed to Learning</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              As a dedicated student of Cyber Security & Digital Forensics, I am continuously expanding my knowledge through coursework, practical labs, and self-directed learning. My goal is to become a skilled security professional who can protect systems and investigate cyber incidents.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Education;