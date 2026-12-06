/* ==========================================================
   data.js — EVERYTHING personal lives here.
   Change the text between the quotes and the page updates.
   ========================================================== */

const profile = {
  name: "Your Name",
  role: "Software Engineer",
  intro:
    "I love the work itself: turning a problem into something that runs, " +
    "and picking up new skills along the way.",

  // Put a photo file in this same folder (e.g. "photo.jpg") and write its name here.
  // Leave it as "" to show your initials instead.
  photo: "",

  email: "your.email@example.com",

  links: {
    cv: "#",        // e.g. "my-cv.pdf" (put the PDF in this folder) or a Google Drive link
    linkedin: "#",  // e.g. "https://www.linkedin.com/in/your-name"
    github: "#",    // e.g. "https://github.com/your-username"
  },

  loves: ["building things", "learning new skills"],

  skills: [
    { name: "HTML",       note: "Structure and meaning of web pages.",  groups: ["web"] },
    { name: "CSS",        note: "Layout, color and responsive design.", groups: ["web"] },
    { name: "JavaScript", note: "Interactivity and logic in the browser.", groups: ["web", "programming"] },
    { name: "MySQL",      note: "Storing and querying relational data.", groups: ["data"] },
    { name: "C++",        note: "Compiled, fast, close to the hardware.", groups: ["programming"] },
  ],

  // These three are placeholders. Replace each with a real project.
  projects: [
    {
      title: "Project one",
      description: "Describe what it does and the problem it solves in one or two sentences.",
      tech: ["HTML", "CSS", "JavaScript"],
      url: "#",
    },
    {
      title: "Project two",
      description: "Describe what it does and the problem it solves in one or two sentences.",
      tech: ["MySQL", "JavaScript"],
      url: "#",
    },
    {
      title: "Project three",
      description: "Describe what it does and the problem it solves in one or two sentences.",
      tech: ["C++"],
      url: "#",
    },
  ],
};