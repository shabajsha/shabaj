import type { SkillGroup } from "@/lib/types";

// Only list tools you have used in a project or in research and can talk about.
// Sources: Resume_SWE_v2.tex and Resume_DS_eBay.tex (Technical Skills), the research files,
// and the project repos.

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "C++", "C", "TypeScript", "JavaScript", "SQL", "Verilog"],
  },
  {
    title: "Backend and systems",
    items: [
      "REST APIs",
      "Node.js",
      "Express",
      "MongoDB",
      "SQLite",
      "JWT auth",
      "POSIX threads",
      "TCP sockets",
      "OpenSSL",
      "React",
    ],
  },
  {
    title: "Machine learning",
    items: [
      "PyTorch",
      "scikit-learn",
      "NumPy",
      "pandas",
      "Hugging Face",
      "Classical ML from scratch",
      "Conformal prediction",
      "Local LLMs (Ollama)",
    ],
  },
  {
    title: "Computer vision and 3D",
    items: [
      "SAM 3",
      "Grounding DINO",
      "RAM++",
      "Qwen3-VL",
      "SigLIP 2",
      "DINOv3",
      "ConceptGraphs",
      "Open3D",
      "OpenCV",
      "RGB-D point clouds",
      "Intel RealSense",
      "Camera calibration",
    ],
  },
  {
    title: "Robotics",
    // CONFIRM: MuJoCo comes from the April 2026 resume (Aloha Sim pipeline)
    items: ["ROS 2", "Nav2", "Gazebo", "RViz2", "URDF", "MuJoCo"],
  },
  {
    title: "Tools",
    items: ["Git", "Linux", "Docker", "CMake", "Pixi", "Jupyter", "Streamlit", "LaTeX"],
  },
  {
    title: "Hardware",
    items: ["Icarus Verilog", "Magic VLSI", "NGSPICE", "Arduino", "ESP32"],
  },
];
