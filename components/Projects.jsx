"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Code2, Layers } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

const ProjectCard = ({ project }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Map icon name to component
  const IconComponent = project.icon === "Layers" ? Layers : Code2;

  const handleMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ x: y * -15, y: x * 15 });
  };

  return (
    <motion.div
      layout
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0 });
        setIsHovered(false);
      }}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered ? "none" : "all 0.5s ease-out",
      }}
      className="flex flex-col group relative glass rounded-2xl overflow-hidden border-white/5 hover:border-indigo-500/50 transition-colors shadow-2xl"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />

        <div className="absolute top-4 right-4 flex gap-2">
          <div className="p-2 glass rounded-lg text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
            <Github size={18} />
          </div>
          <div className="p-2 glass rounded-lg text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 delay-75">
            <ExternalLink size={18} />
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-md bg-indigo-500/10 text-indigo-400">
            <IconComponent size={18} />
          </div>
          <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm mb-6 line-clamp-2">
          {project.description}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5">
          <div className="flex gap-2">
            {(project.tags || []).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={project.link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 text-sm font-bold flex items-center gap-1 hover:translate-x-1 transition-transform"
          >
            Details <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { projects, loading } = usePortfolio();

  if (loading) {
    return (
      <div className="col-span-full flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="col-span-full text-center py-20 glass rounded-3xl border-dashed border-2 border-white/5">
        <p className="text-slate-500">
          No projects found in the database. Add some from the Admin Panel!
        </p>
      </div>
    );
  }

  return (
    <>
      {projects.map((project, index) => (
        <ProjectCard key={project.id || index} project={project} />
      ))}
    </>
  );
};

export default Projects;
