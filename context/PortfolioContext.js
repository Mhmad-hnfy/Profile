"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context)
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const [heroData, setHeroData] = useState({
    name: "Mohamed Hanafy",
    role: "Full Stack Developer",
    bio: "I build robust, scalable, and beautifully designed web applications.",
  });
  const [projects, setProjects] = useState([]);
  const [aboutData, setAboutData] = useState({
    title: "Engineering Excellence",
    description: "Focused on high-performance web applications.",
    features: [],
  });
  const [loading, setLoading] = useState(true);

  // 1. Initial Fetch
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        // Fetch Hero
        const { data: hero } = await supabase
          .from("hero")
          .select("*")
          .eq("id", 1)
          .single();
        if (hero) setHeroData(hero);

        // Fetch About
        const { data: about } = await supabase
          .from("about")
          .select("*")
          .eq("id", 1)
          .single();
        if (about) setAboutData(about);

        // Fetch Projects
        const { data: projs } = await supabase
          .from("projects")
          .select("*")
          .order("created_at", { ascending: false });
        if (projs) setProjects(projs);
      } catch (err) {
        console.error("Supabase fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // 2. Mutations
  const updateHero = async (newData) => {
    const { error } = await supabase.from("hero").update(newData).eq("id", 1);
    if (error) {
      console.error("Hero Update Error:", error.message);
      alert("خطأ في تحديث البيانات: " + error.message);
    } else {
      setHeroData((prev) => ({ ...prev, ...newData }));
    }
  };

  const updateAbout = async (newData) => {
    const { error } = await supabase.from("about").update(newData).eq("id", 1);
    if (error) {
      console.error("About Update Error:", error.message);
      alert("خطأ في تحديث البيانات: " + error.message);
    } else {
      setAboutData((prev) => ({ ...prev, ...newData }));
    }
  };

  const addProject = async (project) => {
    console.log("Adding Project Payload:", project);
    const { data, error } = await supabase
      .from("projects")
      .insert([project])
      .select();

    if (error) {
      console.error("Project Insert Error:", error.message, error.details);
      alert(
        "فشل إضافة المشروع: " +
          error.message +
          "\nتأكد من تنفيذ أمر SQL ALTER TABLE الذي أرسلته لك.",
      );
    } else if (data) {
      setProjects((prev) => [data[0], ...prev]);
    }
  };

  const deleteProject = async (id) => {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      console.error("Project Delete Error:", error.message);
    } else {
      setProjects((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const updateProject = async (id, updatedProject) => {
    const { error } = await supabase
      .from("projects")
      .update(updatedProject)
      .eq("id", id);
    if (error) {
      console.error("Project Update Error:", error.message);
      alert("خطأ في تعديل المشروع: " + error.message);
    } else {
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updatedProject } : p)),
      );
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        heroData,
        updateHero,
        projects,
        addProject,
        deleteProject,
        updateProject,
        aboutData,
        updateAbout,
        loading,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
