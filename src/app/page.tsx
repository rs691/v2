import type { ComponentProps } from 'react';
import { Github, Linkedin, Mail, Phone, Briefcase, GraduationCap, Award, Code2, ExternalLink, Download } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';

const personalInfo = {
  name: "Alex Doe",
  title: "Full-Stack Software Engineer",
  photoUrl: "https://picsum.photos/128/128",
  bio: "A passionate and creative full-stack developer with a knack for building beautiful, functional, and scalable web applications. Experienced in both front-end and back-end development, with a strong focus on user experience and clean code.",
  contact: {
    email: "alex.doe@email.com",
    phone: "+1 (555) 123-4567",
    social: [
      { name: "GitHub", url: "#", icon: Github },
      { name: "LinkedIn", url: "#", icon: Linkedin },
    ]
  },
  resumeUrl: "/resume.pdf"
};

const workExperience = [
  {
    company: "Innovate Inc.",
    role: "Senior Software Engineer",
    period: "2020 - Present",
    description: [
      "Led the development of a new client-facing dashboard using React and TypeScript, resulting in a 20% increase in user engagement.",
      "Architected and implemented a scalable microservices backend with Node.js and Docker, improving system performance by 30%.",
      "Mentored junior developers and conducted code reviews to maintain high code quality standards."
    ],
    skills: ["React", "TypeScript", "Node.js", "Docker", "AWS"]
  },
  {
    company: "Tech Solutions",
    role: "Software Engineer",
    period: "2018 - 2020",
    description: [
      "Developed and maintained features for a large-scale e-commerce platform.",
      "Collaborated with cross-functional teams to deliver high-quality software solutions.",
      "Wrote unit and integration tests to ensure application reliability."
    ],
    skills: ["JavaScript", "Next.js", "GraphQL", "PostgreSQL"]
  }
];

const personalProjects = [
  {
    title: "Portfolio Website",
    description: "This very website! A personal portfolio built with Next.js, TypeScript, and Tailwind CSS to showcase my skills and projects.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    sourceUrl: "#",
  },
  {
    title: "Task Management App",
    description: "A full-stack task management application with features like drag-and-drop, due dates, and user authentication.",
    tags: ["React", "Firebase", "Express", "MongoDB"],
    sourceUrl: "#",
    liveUrl: "#",
  }
];

const academicProjects = [
  {
    title: "Compiler for a Simple Language",
    description: "Developed a compiler for a custom programming language, including lexical analysis, parsing, and code generation phases.",
    tags: ["C++", "Compilers", "Data Structures"],
    sourceUrl: "#",
  },
  {
    title: "Machine Learning Image Classifier",
    description: "Trained a convolutional neural network (CNN) to classify images from the CIFAR-10 dataset with 90% accuracy.",
    tags: ["Python", "TensorFlow", "Machine Learning"],
    sourceUrl: "#",
  }
];

const education = [
  {
    institution: "University of Technology",
    degree: "Bachelor of Science in Computer Science",
    period: "2014 - 2018"
  }
];

const awards = [
  {
    title: "Dean's List",
    issuer: "University of Technology",
    year: "2017, 2018"
  },
  {
    title: "Hackathon Winner",
    issuer: "Innovate Inc. Annual Hackathon",
    year: "2021"
  }
];

type SectionProps = {
  title: string;
  icon: React.ElementType;
} & ComponentProps<"section">;

function Section({ title, icon: Icon, children, ...props }: SectionProps) {
  return (
    <section {...props}>
      <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
        <Icon className="h-6 w-6 text-primary" />
        {title}
      </h2>
      <div className="pl-8">
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12 max-w-6xl">
        <header className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-12">
          <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-primary">
            <AvatarImage src={personalInfo.photoUrl} alt={personalInfo.name} data-ai-hint="professional portrait" />
            <AvatarFallback>{personalInfo.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-primary">{personalInfo.name}</h1>
            <h2 className="text-xl md:text-2xl font-medium text-foreground/80 mt-1">{personalInfo.title}</h2>
            <p className="mt-4 text-muted-foreground">{personalInfo.bio}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href={`mailto:${personalInfo.contact.email}`}>
                <Button variant="outline" size="sm"><Mail className="mr-2" /> {personalInfo.contact.email}</Button>
              </a>
              <a href={`tel:${personalInfo.contact.phone}`}>
                <Button variant="outline" size="sm"><Phone className="mr-2" /> {personalInfo.contact.phone}</Button>
              </a>
              {personalInfo.contact.social.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="icon" asChild>
                    <social.icon aria-label={social.name} />
                  </Button>
                </a>
              ))}
              <a href={personalInfo.resumeUrl} download>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90"><Download className="mr-2" /> Download Resume</Button>
              </a>
            </div>
          </div>
        </header>

        <main className="grid gap-16 lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2 space-y-12">
            <Section title="Work Experience" icon={Briefcase}>
              <div className="relative border-l-2 border-primary/20 pl-6 space-y-10">
                {workExperience.map((job, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-primary" />
                    <p className="font-semibold text-primary">{job.period}</p>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="text-muted-foreground">{job.company}</p>
                    <ul className="mt-2 list-disc list-inside text-foreground/80 space-y-1">
                      {job.description.map((desc, i) => <li key={i}>{desc}</li>)}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {job.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Personal Projects" icon={Code2}>
              <div className="grid gap-6 md:grid-cols-2">
                {personalProjects.map((project) => (
                  <Card key={project.title} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex justify-between items-start">
                        {project.title}
                        <div className="flex gap-2">
                          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Github /></a>}
                          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><ExternalLink /></a>}
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm">{project.description}</p>
                    </CardContent>
                    <CardFooter>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </Section>

            <Section title="Academic Projects" icon={Code2}>
               <div className="grid gap-6 md:grid-cols-2">
                {academicProjects.map((project) => (
                  <Card key={project.title} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex justify-between items-start">
                        {project.title}
                        <div className="flex gap-2">
                          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Github /></a>}
                          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><ExternalLink /></a>}
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm">{project.description}</p>
                    </CardContent>
                    <CardFooter>
                       <div className="flex flex-wrap gap-2">
                        {project.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </Section>
          </div>

          <aside className="space-y-12">
            <Section title="Education" icon={GraduationCap}>
              {education.map((edu, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold">{edu.institution}</h3>
                  <p className="text-muted-foreground">{edu.degree}</p>
                  <p className="text-sm text-primary font-medium">{edu.period}</p>
                </div>
              ))}
            </Section>

            <Section title="Awards & Recognition" icon={Award}>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <div key={index}>
                    <h3 className="font-semibold">{award.title}</h3>
                    <p className="text-muted-foreground text-sm">{award.issuer} - {award.year}</p>
                  </div>
                ))}
              </div>
            </Section>
          </aside>
        </main>

        <footer className="text-center mt-12 pt-8 border-t">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
