// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";

// Import motion from 'framer-motion'
import { motion } from "framer-motion";

(async () => {
  const { createServer } = await import('vite');

  const server = await createServer();
  await server.listen();
})();

function Navbar() {
  return (
    <nav className="bg-black text-white py-4 px-6 shadow-md sticky top-0 z-50">
      <ul className="flex gap-6 text-lg font-semibold">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/achievements">Achievements</Link></li>
      </ul>
    </nav>
  );
}

// Wrap your section components with motion.div to add animations
const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  },
};

function Home() {
  return (
    <motion.section
      className="space-y-24 px-6 py-12"
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      {/* Section 1: Big photo and name */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <img
          src="/harshita-profile.jpg"
          alt="Harshita Yadav"
          className="w-96 h-96 object-cover rounded-full shadow-xl border-4 border-purple-500 hover:scale-105 transition-transform duration-700"
        />
        <div className="text-center md:text-left">
          <motion.h1
            className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Harshita Yadav
          </motion.h1>
          <motion.p
            className="text-xl mt-4 text-gray-400"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Aspiring Software Developer
          </motion.p>
        </div>
      </motion.div>

      {/* Section 2: About summary */}
      <motion.div
        className="max-w-4xl mx-auto text-center md:text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <h2 className="text-3xl font-bold text-purple-400 mb-4">About</h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          I'm a passionate Software Developer with a strong foundation in Java, DSA, and full-stack MERN development. From building real-time chat apps and scalable platforms like DataVisualizer to mastering computer science fundamentals, I'm driven by solving real-world problems through clean, efficient code. I'm also an active contributor in hackathons and problem-solving platforms.
        </p>
      </motion.div>

      {/* Section 2: About summary */}
      <motion.div
        className="max-w-4xl mx-auto text-center md:text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <h2 className="text-3xl font-bold text-purple-400 mb-4">Short Term Goal</h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          To secure an SDE internship at a reputed tech company by building strong foundations in Data Structures & Algorithms (DSA), improving problem-solving skills on platforms like LeetCode, and developing 1–2 solid personal or open-source projects using industry-relevant tech stacks platforms.
        </p>
      </motion.div>

      {/* Section 2: About summary */}
      <motion.div
        className="max-w-4xl mx-auto text-center md:text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <h2 className="text-3xl font-bold text-purple-400 mb-4">Long Term Goal</h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          To become a highly skilled and industry-ready software developer by consistently improving technical skills, contributing to real-world projects, gaining internship experience, and preparing to secure a full-time role at a top tech company upon graduation.
        </p>
      </motion.div>

      {/* Section 2: About summary */}
      <motion.div
        className="max-w-4xl mx-auto text-center md:text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <h2 className="text-3xl font-bold text-purple-400 mb-4">Hobbies</h2>
        <ul>
           <li>🔹Coding side projects &amp; Hackathons</li>
           <li>🔹Traveling &amp; exploring cultures</li>
           <li>🔹Reading (fiction)</li>
           <li>🔹Music (singing, guitar, etc.)</li>
           <li>🔹Fitness, Yoga &amp; Dance</li>
        </ul>
      </motion.div>

      {/* Section 2: About summary */}
      <motion.div
        className="max-w-4xl mx-auto text-center md:text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        <h2 className="text-3xl font-bold text-purple-400 mb-4">My Journey</h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          Growing up in Bhiwadi, I was always curious about how things worked — especially anything related to technology. I still remember the excitement of making my first website in school. It was simple, but it got me hooked. That moment sparked my interest in tech, and I started learning more on my own.
          As I explored more, I began experimenting with different programming languages like Java and Python. I built small websites, fun mini-games, and even a chat app. Some projects worked well, and some didn’t — but every mistake taught me something new.
          In college, I got more serious about tech. I started working on real-world projects, learned full-stack web development, and even explored socket programming and system design. Each project helped me grow and pushed me to improve.
          Now, I love turning ideas into real working applications. Technology isn’t just something I study — it’s something I truly enjoy. This portfolio is a collection of my work and my journey so far — and there’s still so much more to come.
        </p>
      </motion.div>

      {/* Section 3: Contact and Links */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
      >
        <h2 className="text-3xl font-bold text-purple-400 mb-4">Contact</h2>
        <p className="text-md text-gray-300">Jaipur, Rajasthan</p>
        <p className="text-md text-gray-300">+91-8306438617</p>
        <p className="text-md text-gray-300 mb-4">yadavharshita.2401@gmail.com</p>
        <div className="flex justify-center gap-4">
          <motion.a
            href="https://github.com/HarshuYs124"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button variant="outline" className="border-gray-700 bg-gray-900 text-white hover:border-purple-500 hover:text-purple-300">
              <Github className="mr-2" /> GitHub
            </Button>
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/harshita-yadav-041aa424a"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button variant="outline" className="border-gray-700 bg-gray-900 text-white hover:border-blue-500 hover:text-blue-300">
              <Linkedin className="mr-2" /> LinkedIn
            </Button>
          </motion.a>
        </div>
      </motion.div>
    </motion.section>
  );
}

function Projects() {
  const projectList = [
    {
      title: 'Data Visualizer',
      desc: 'Built a responsive app to visualize sorting/search algorithms interactively..',
      link:'https://github.com/HarshuYs124/Database-Manager'
    },
    {
      title: 'Chat Application ( Chaty Chat )',
      desc: 'Real-time multi-user chat system built with Java socket programming.',
      link: 'https://github.com/HarshuYs124/Chaty'
    },
    {
      title: 'Online DB Manager',
      desc: 'CRUD operations for MySQL DB using PHP with validation and record handling.',
      link: 'https://github.com/HarshuYs124/Database-Manager'
    }
  ];

  return (
    <motion.section
      className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6"
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.2 } }
      }}
    >
      {projectList.map((project, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
        >
          <Card className="bg-gray-900 border border-gray-700 rounded-xl transform hover:-translate-y-1 hover:scale-105 transition duration-500">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-purple-300">{project.title}</h2>
              <p className="text-sm text-gray-400 mb-3">{project.desc}</p>
              <a href={project.link} className="text-purple-400 underline hover:text-purple-200">View Project</a>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.section>
  );
}

function Skills() {
  const skills = [
    { name: 'Java', icon: '☕' },
    { name: 'C', icon: '💻' },
    { name: 'HTML', icon: '🌐' },
    { name: 'CSS', icon: '🎨' },
    { name: 'JavaScript', icon: '✨' },
    { name: 'React.js', icon: '⚛️' },
    { name: 'Node.js', icon: '🌲' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'MySQL', icon: '🗄️' },
    { name: 'Data Structures & Algorithms', icon: '🧠' },
    { name: 'Operating Systems', icon: '🖥️' },
    { name: 'Computer Networks', icon: '📡' },
    { name: 'Socket.io', icon: '🔌' },
  ];

  return (
    <motion.section
      className="p-6"
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      <h2 className="text-3xl font-bold text-purple-400 mb-4">Skills</h2>
      <p className="text-gray-400 mb-4 max-w-3xl">
        I have a well-rounded technical stack grounded in software engineering fundamentals. My strengths lie in building full-stack applications, solving algorithmic challenges, and using modern tools for scalable backend systems.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg text-center shadow hover:scale-105 hover:bg-purple-700 transition-transform duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="text-2xl mb-1">{skill.icon}</div>
            <div className="text-sm">{skill.name}</div>
          </motion.div>
        ))}
      </div>
      <div className="mt-12">
        <h3 className="text-2xl font-semibold text-purple-300 mb-6">Soft Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <motion.div
            className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg text-center shadow hover:scale-105 hover:bg-purple-700 transition duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            Team Collaboration
          </motion.div>
          <motion.div
            className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg text-center shadow hover:scale-105 hover:bg-purple-700 transition duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            Communication
          </motion.div>
          <motion.div
            className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg text-center shadow hover:scale-105 hover:bg-purple-700 transition duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            Problem Solving
          </motion.div>
          <motion.div
            className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg text-center shadow hover:scale-105 hover:bg-purple-700 transition duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            Adaptability
          </motion.div>
          <motion.div
            className="bg-gray-800 text-gray-200 px-4 py-3 rounded-lg text-center shadow hover:scale-105 hover:bg-purple-700 transition duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            Time Management
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

function Education() {
  return (
    <motion.section
      className="p-6"
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      <h2 className="text-3xl font-bold text-purple-400 mb-6">Education</h2>
      <p className="text-gray-400 mb-8 max-w-3xl">
        My academic journey has equipped me with a solid foundation in core computer science concepts, coupled with hands-on experience through projects and internships.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          className="bg-gray-800 text-gray-200 p-6 rounded-lg shadow hover:scale-105 transition-transform duration-300"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold text-purple-300 mb-2">B.Tech in Computer Science Engineering</h3>
          <p className="text-sm">JECRC University, Jaipur (2022 – Present)</p>
          <p className="text-sm">CGPA: 8.8/10</p>
        </motion.div>
        <motion.div
          className="bg-gray-800 text-gray-200 p-6 rounded-lg shadow hover:scale-105 transition-transform duration-300"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold text-purple-300 mb-2">High School (CBSE)</h3>
          <p className="text-sm">Modern Public School, Bhiwadi (2022)</p>
          <p className="text-sm">Score: 8.2/10</p>
          
        </motion.div>
      </div>
    </motion.section>
  );
}

function Achievements() {
  const achievements = [
    {
      title: "Google Cloud Computing Fundamentals",
      image: "/public/achievements/cloud-fundamentals.png",
    },
    {
      title: "Networking Fundamentals in Google Cloud",
      image: "/public/achievements/networking-cloud.png",
    },
    {
      title: "MongoDB for Developers",
      image: "/public/achievements/mongodb.png",
    },
    {
      title: "Smart India Hackathon Semi-Finalist",
      image: "/public/achievements/sih.png",
    },
    {
      title: "CoadAthon",
      image: "/public/achievements/code.png",
    },
    {
      title: "180+ on leetcode",
      image: "/public/achievements/leet.png",
    },
    {
      title: "web development",
      image: "/public/achievements/wen.png",
    },
    {
      title: "python for data science",
      image: "/public/achievements/python.png",
    },
    {
      title: "html css",
      image: "/public/achievements/html.png",
    },
    {
      title: "problem solving",
      image: "/public/achievements/problem.png",
    },
    {
      title: "java programming",
      image: "/public/achievements/java.png",
    },
  ];
  return (
    <motion.section
      className="p-6"
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      <h2 className="text-3xl font-bold text-purple-400 mb-4">Certifications & Achievements</h2>
      <p className="text-gray-400 mb-4 max-w-3xl">
        Throughout my learning and development journey, I've earned recognitions in coding platforms and completed certifications that strengthen my expertise in development and cloud technologies.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-800 text-gray-200 p-4 rounded-lg shadow hover:scale-105 transition-transform duration-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-40 object-contain mb-2 rounded"
            />
            <p className="text-sm font-medium text-center">{item.title}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default function Portfolio() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/education" element={<Education />} />
          <Route path="/achievements" element={<Achievements />} />
        </Routes>
      </div>
    </Router>
  );
}