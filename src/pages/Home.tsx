import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, GraduationCap, Award, BookOpen, ArrowRight, Terminal, Code, Download, Search } from "lucide-react";
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import zainPortrait from "@/assets/zain-portrait.jpg";
const Home = () => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  const highlights = [{
    icon: Award,
    title: "IEEE Seminar Participant",
    description: "Attended 'Emerging Cyber Security Threats & The State of the Art' seminar (Oct 2025)"
  }, {
    icon: GraduationCap,
    title: "DAE in CIT - Grade A",
    description: "Diploma of Associate Engineering in Computer Information Technology (Punjab Board)"
  }, {
    icon: BookOpen,
    title: "Active IUB Student",
    description: "BS Cyber Security & Digital Forensics at The Islamia University of Bahawalpur"
  }];
  const interests = ["Ethical Hacking", "Digital Forensics", "Network Security", "Penetration Testing", "Programming", "Malware Analysis"];
  return <Layout>
      {/* Animated cursor glow */}
      <div className="fixed w-96 h-96 rounded-full pointer-events-none z-0 transition-all duration-1000 ease-out" style={{
      background: `radial-gradient(circle, hsl(var(--cyber-glow) / 0.1) 0%, transparent 70%)`,
      left: mousePosition.x - 192,
      top: mousePosition.y - 192
    }} />

      {/* Hero Section */}
      <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/5 rounded-full blur-3xl animate-float" style={{
          animationDelay: "1s"
        }} />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyber-glow/5 rounded-full blur-3xl animate-float" style={{
          animationDelay: "2s"
        }} />
        </div>

        {/* Matrix-style lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {[...Array(20)].map((_, i) => <div key={i} className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent" style={{
          top: `${i * 5}%`,
          width: "100%",
          animation: `pulse ${2 + i * 0.1}s ease-in-out infinite`,
          animationDelay: `${i * 0.2}s`
        }} />)}
        </div>

        <div className={`container mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left Column - Text Content */}
            <div className="space-y-6 text-center md:text-left">
              <div className="inline-block">
                <p className="text-primary text-sm md:text-base font-mono tracking-widest mb-2 animate-pulse">
                  $ whoami
                </p>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in">
                <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                  Zain Ali
                </span>
              </h1>
              
              <div className="space-y-2">
                <p className="text-xl md:text-2xl font-bold text-primary glow-text">
                  BS Cyber Security & Digital Forensics Student
                </p>
                <p className="text-sm md:text-base text-muted-foreground">
                  Department of Information & Communication Engineering
                </p>
                <p className="text-sm md:text-base text-muted-foreground">
                  The Islamia University of Bahawalpur
                </p>
              </div>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                <Code className="inline h-5 w-5 text-primary mr-2" />
                Passionate about cyber security and digital forensics. I enjoy exploring ethical hacking, penetration testing, networking fundamentals, and programming to build a strong foundation in security.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <Link to="/projects" className="group">
                  <Button size="lg" className="glow-border group relative overflow-hidden w-full sm:w-auto">
                    <span className="relative z-10 flex items-center">
                      View Projects
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                  </Button>
                </Link>
                <Link to="/cv" className="group">
                  <Button size="lg" variant="outline" className="group border-primary/30 hover:border-primary hover:bg-primary/10 w-full sm:w-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column - Portrait with Search Bar */}
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                {/* Profile Image */}
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 glow-border">
                  <img alt="Zain Ali - Cyber Security Student" className="w-full h-full object-cover object-top" src="/lovable-uploads/87534d41-d0fd-4910-832c-e008ec88763d.jpg" />
                </div>
                <div className="absolute -inset-4 bg-primary/10 rounded-full blur-2xl -z-10 animate-glow-pulse" />
                
                {/* Creative Search Bar Element */}
                <div className="absolute -bottom-4 -right-4 md:-right-12 bg-card/95 backdrop-blur-md rounded-xl shadow-2xl border border-border/50 p-3 min-w-[220px] md:min-w-[280px] animate-fade-in" style={{
                animationDelay: '0.5s'
              }}>
                  <div className="flex items-center gap-2 border-b border-border/30 pb-2 mb-2">
                    <div className="flex-1 flex items-center gap-2 bg-background/50 rounded-lg px-3 py-2">
                      <span className="text-foreground font-medium text-sm md:text-base overflow-hidden whitespace-nowrap">
                        <span className="inline-block animate-pulse">Zain Ali</span>
                        <span className="animate-pulse text-primary">|</span>
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Search className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div className="bg-background/30 rounded-lg px-3 py-2">
                    <p className="text-xs text-muted-foreground">
                      BS Student specializing in
                    </p>
                    <p className="text-sm font-semibold text-primary">
                      Cyber Security & Digital Forensics
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full p-1">
            <div className="w-1 h-3 bg-primary rounded-full mx-auto animate-pulse" />
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 px-4 border-t border-border/50 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-mono mb-2">$ cat highlights.txt</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="glow-text">Highlights</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {highlights.map((item, index) => {
            const Icon = item.icon;
            return <div key={index} className="card-cyber p-6 text-center group" style={{
              animationDelay: `${index * 0.1}s`
            }}>
                  <Icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:animate-glow-pulse" />
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>;
          })}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-mono mb-2">$ echo $INTERESTS</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 glow-text">
              Areas of Interest
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {interests.map((interest, index) => <div key={index} className="px-6 py-3 bg-card/50 border border-border/50 rounded-lg backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 hover:scale-110 cursor-pointer" style={{
            animationDelay: `${index * 0.05}s`
          }}>
                <span className="font-mono text-sm">{interest}</span>
              </div>)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-border/50 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="card-cyber p-12 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyber-purple/10" />
            <div className="relative z-10">
              <GraduationCap className="h-16 w-16 text-primary mx-auto mb-6 animate-glow-pulse" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Let's Connect!
              </h2>
              <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
                I'm always eager to learn, collaborate on projects, and discuss cyber security topics. Feel free to reach out!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" className="glow-border group">
                    <Terminal className="mr-2 h-5 w-5" />
                    Get In Touch
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="border-primary/30 hover:border-primary hover:bg-primary/10">
                    <Shield className="mr-2 h-5 w-5" />
                    Learn More About Me
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Home;