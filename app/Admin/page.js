"use client";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { usePortfolio } from "@/context/PortfolioContext";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Settings,
  Layers,
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  ChevronRight,
  Monitor,
  User,
  Code,
  LogOut,
  Loader2,
} from "lucide-react";

export default function AdminDashboard() {
  const {
    heroData,
    updateHero,
    projects,
    addProject,
    deleteProject,
    updateProject,
    aboutData,
    updateAbout,
  } = usePortfolio();

  const router = useRouter();
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("hero");
  const [editingProject, setEditingProject] = useState(null);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function uploadImage(e) {
    let file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    let { error: uploadError } = await supabase.storage
      .from("projects")
      .upload(filePath, file);

    if (uploadError) {
      alert("Error uploading image: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from("projects").getPublicUrl(filePath);

    if (editingProject) {
      setEditingProject({ ...editingProject, image: data.publicUrl });
    } else {
      setNewProject({ ...newProject, image: data.publicUrl });
    }
    setUploading(false);
  }

  useEffect(() => {
    async function getSession() {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) throw error;

        if (!session) {
          router.push("/login");
        } else {
          setSession(session);
          setAuthLoading(false);
        }
      } catch (error) {
        console.error("Error checking session:", error.message);
        router.push("/login");
      }
    }
    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) router.push("/login");
    });

    return () => subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // Hero Form State (Updated when heroData loads)
  const [heroForm, setHeroForm] = useState(heroData);
  useEffect(() => {
    setHeroForm(heroData);
  }, [heroData]);

  const handleHeroSave = () => {
    updateHero(heroForm);
    alert("Hero updated successfully!");
  };

  // New Project State
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    tags: "",
    icon: "Layers",
    link: "",
  });

  const handleAddProject = () => {
    const tagsArray =
      typeof newProject.tags === "string"
        ? newProject.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

    addProject({
      ...newProject,
      tags: tagsArray,
    });
    setNewProject({
      title: "",
      description: "",
      image: "",
      category: "",
      tags: "",
      icon: "Layers",
      link: "",
    });
    setShowNewProjectModal(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="text-indigo-500 animate-spin" size={40} />
          <p className="text-slate-400 font-medium animate-pulse">
            Verifying Session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 glass flex flex-col p-6 gap-8">
        <div className="flex items-center gap-2 px-2">
          <div className="p-2 bg-indigo-600 rounded-lg shadow-lg glow-shadow">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            Admin
            <span className="text-indigo-500 text-sm italic ml-1">Panel</span>
          </span>
        </div>

        <nav className="flex flex-col gap-2">
          {[
            { id: "hero", label: "Hero Section", icon: <User size={18} /> },
            { id: "projects", label: "Projects", icon: <Layers size={18} /> },
            { id: "about", label: "About Info", icon: <Code size={18} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-lg glow-shadowScale-105"
                  : "hover:bg-white/5 text-slate-400"
              }`}
            >
              {tab.icon}
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-2">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white transition-colors group"
          >
            <Monitor size={18} />
            <span className="text-sm">View Site</span>
            <ChevronRight
              size={14}
              className="ml-auto group-hover:translate-x-1 transition-transform"
            />
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2 capitalize">
              {activeTab} Management
            </h1>
            <p className="text-slate-500 text-sm italic">
              Configure your {activeTab} section content.
            </p>
          </div>
          {activeTab === "projects" && (
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all active:scale-95 shadow-lg"
            >
              <Plus size={18} /> Add Project
            </button>
          )}
        </header>

        <div className="max-w-4xl">
          {activeTab === "hero" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 glass p-8 rounded-2xl border-white/5"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                    Name
                  </label>
                  <input
                    type="text"
                    value={heroForm.name}
                    onChange={(e) =>
                      setHeroForm({ ...heroForm, name: e.target.value })
                    }
                    className="w-full bg-[#0b1120] border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                    Role Title
                  </label>
                  <input
                    type="text"
                    value={heroForm.role}
                    onChange={(e) =>
                      setHeroForm({ ...heroForm, role: e.target.value })
                    }
                    className="w-full bg-[#0b1120] border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                  Long Bio
                </label>
                <textarea
                  rows={5}
                  value={heroForm.bio}
                  onChange={(e) =>
                    setHeroForm({ ...heroForm, bio: e.target.value })
                  }
                  className="w-full bg-[#0b1120] border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none transition-colors resize-none"
                />
              </div>
              <button
                onClick={handleHeroSave}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-xl font-bold shadow-lg transition-all active:scale-95"
              >
                <Save size={18} /> Save Changes
              </button>
            </motion.div>
          )}

          {activeTab === "projects" && (
            <div className="grid gap-6">
              {projects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={project.id}
                  className="glass p-5 rounded-2xl border-white/5 flex items-center gap-6 group"
                >
                  <img
                    src={project.image}
                    alt=""
                    className="w-24 h-16 rounded-xl object-cover border border-white/10"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">{project.title}</h4>
                    <p className="text-slate-500 text-xs">
                      {project.category} • {project.tags.join(", ")}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setEditingProject({
                          ...project,
                          tags: project.tags.join(", "),
                        })
                      }
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-400 transition-all font-bold"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          {activeTab === "about" && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="glass p-8 rounded-2xl border-white/5 space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Code className="text-indigo-500" /> General Info
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                      About Title
                    </label>
                    <input
                      type="text"
                      value={aboutData.title}
                      onChange={(e) => updateAbout({ title: e.target.value })}
                      className="w-full bg-[#0b1120] border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={aboutData.description}
                      onChange={(e) =>
                        updateAbout({ description: e.target.value })
                      }
                      className="w-full bg-[#0b1120] border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="glass p-8 rounded-2xl border-white/5 space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Layers className="text-indigo-500" /> Key Features
                </h3>
                <div className="grid gap-4">
                  {aboutData.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col md:flex-row gap-4 p-4 bg-white/5 rounded-xl border border-white/5"
                    >
                      <div className="flex-1 space-y-3">
                        <input
                          value={feature.title}
                          onChange={(e) => {
                            const newFeatures = [...aboutData.features];
                            newFeatures[idx].title = e.target.value;
                            updateAbout({ features: newFeatures });
                          }}
                          className="w-full bg-transparent border-b border-white/10 p-1 font-bold outline-none focus:border-indigo-500"
                          placeholder="Feature Title"
                        />
                        <input
                          value={feature.desc}
                          onChange={(e) => {
                            const newFeatures = [...aboutData.features];
                            newFeatures[idx].desc = e.target.value;
                            updateAbout({ features: newFeatures });
                          }}
                          className="w-full bg-transparent border-b border-white/10 p-1 text-sm text-slate-400 outline-none focus:border-indigo-500"
                          placeholder="Feature Description"
                        />
                      </div>
                      <select
                        value={feature.icon}
                        onChange={(e) => {
                          const newFeatures = [...aboutData.features];
                          newFeatures[idx].icon = e.target.value;
                          updateAbout({ features: newFeatures });
                        }}
                        className="bg-[#0b1120] text-xs border border-white/10 rounded-lg p-2 outline-none h-fit"
                      >
                        <option value="Zap">Zap</option>
                        <option value="Layout">Layout</option>
                        <option value="Cpu">Cpu</option>
                        <option value="ShieldCheck">Shield</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Modals */}
      {(showNewProjectModal || editingProject) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => {
              setShowNewProjectModal(false);
              setEditingProject(null);
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-lg glass p-8 rounded-3xl border border-white/10 shadow-3xl bg-[#0b1120]"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              {editingProject ? (
                <Edit3 className="text-indigo-500" />
              ) : (
                <Plus className="text-indigo-500" />
              )}
              {editingProject ? "Edit Project" : "New Project"}
            </h2>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-1">
                  Project Title
                </label>
                <input
                  placeholder="e.g. Portfolio Website"
                  value={
                    editingProject ? editingProject.title : newProject.title
                  }
                  onChange={(e) => {
                    if (editingProject)
                      setEditingProject({
                        ...editingProject,
                        title: e.target.value,
                      });
                    else
                      setNewProject({ ...newProject, title: e.target.value });
                  }}
                  className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none text-sm transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-1">
                  Description
                </label>
                <textarea
                  placeholder="What is this project about?"
                  value={
                    editingProject
                      ? editingProject.description
                      : newProject.description
                  }
                  onChange={(e) => {
                    if (editingProject)
                      setEditingProject({
                        ...editingProject,
                        description: e.target.value,
                      });
                    else
                      setNewProject({
                        ...newProject,
                        description: e.target.value,
                      });
                  }}
                  className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none h-24 text-sm resize-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-1">
                    Category
                  </label>
                  <input
                    placeholder="e.g. Full Stack"
                    value={
                      editingProject
                        ? editingProject.category
                        : newProject.category
                    }
                    onChange={(e) => {
                      if (editingProject)
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value,
                        });
                      else
                        setNewProject({
                          ...newProject,
                          category: e.target.value,
                        });
                    }}
                    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-1">
                    Tags
                  </label>
                  <input
                    placeholder="React, Node, etc."
                    value={
                      editingProject ? editingProject.tags : newProject.tags
                    }
                    onChange={(e) => {
                      if (editingProject)
                        setEditingProject({
                          ...editingProject,
                          tags: e.target.value,
                        });
                      else
                        setNewProject({ ...newProject, tags: e.target.value });
                    }}
                    className="w-full bg-white/5 border border-white/10 p-3 rounded-xl text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-1">
                  Project Image
                </label>
                <div className="space-y-2">
                  {(editingProject?.image || newProject.image) && (
                    <img
                      src={
                        editingProject ? editingProject.image : newProject.image
                      }
                      alt="Preview"
                      className="w-full h-32 object-cover rounded-xl border border-white/10"
                    />
                  )}
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={uploadImage}
                      className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none text-sm transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 cursor-pointer"
                      disabled={uploading}
                    />
                    {uploading && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <Loader2
                          className="animate-spin text-indigo-500"
                          size={18}
                        />
                        <span className="text-xs text-slate-400">
                          Uploading...
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-1">
                  Project Link
                </label>
                <input
                  placeholder="https://github.com/..."
                  value={editingProject ? editingProject.link : newProject.link}
                  onChange={(e) => {
                    if (editingProject)
                      setEditingProject({
                        ...editingProject,
                        link: e.target.value,
                      });
                    else setNewProject({ ...newProject, link: e.target.value });
                  }}
                  className="w-full bg-white/5 border border-white/10 p-3 rounded-xl focus:border-indigo-500 outline-none text-sm transition-all"
                />
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => {
                  setShowNewProjectModal(false);
                  setEditingProject(null);
                }}
                className="flex-1 px-4 py-3 rounded-xl font-bold bg-white/5 hover:bg-white/10 transition-all border border-white/5 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (editingProject) {
                    updateProject(editingProject.id, {
                      ...editingProject,
                      tags:
                        typeof editingProject.tags === "string"
                          ? editingProject.tags.split(",").map((t) => t.trim())
                          : editingProject.tags,
                    });
                    setEditingProject(null);
                    alert("Project updated successfully!");
                  } else {
                    handleAddProject();
                  }
                }}
                className="flex-1 px-4 py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 shadow-lg glow-shadow transition-all text-sm"
              >
                {editingProject ? "Save Changes" : "Create Project"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
