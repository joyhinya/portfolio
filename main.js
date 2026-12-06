/* ==========================================================
   main.js — runs last. Connects your data to the page and
   calls the other files.
   ========================================================== */

// ----- Basic text -----
document.title = profile.name + " | " + profile.role;
document.getElementById("logo").textContent = profile.name;
document.getElementById("role").textContent = profile.role;
document.getElementById("name").textContent = profile.name;
document.getElementById("intro").textContent = profile.intro;
document.getElementById("footer-name").textContent = profile.name;
document.getElementById("year").textContent = new Date().getFullYear();

// ----- Avatar: photo if you gave one, otherwise your initials -----
const avatar = document.getElementById("avatar");

if (profile.photo) {
  const img = document.createElement("img");
  img.src = profile.photo;
  img.alt = "Photo of " + profile.name;
  avatar.appendChild(img);
} else {
  const initials = profile.name
    .split(" ")
    .map(function (word) { return word[0]; })
    .join("")
    .slice(0, 2)
    .toUpperCase();
  avatar.textContent = initials;
}

// ----- The "about me as code" card -----
function buildCodeCard() {
  const quote = function (text) { return '<span class="c-str">"' + text + '"</span>'; };
  const list = function (items) { return "[" + items.map(quote).join(", ") + "]"; };
  const key = function (name) { return '<span class="c-key">' + name + "</span>"; };

  const skillNames = profile.skills.map(function (skill) { return skill.name; });

  const lines = [
    '<span class="c-kw">const</span> <span class="c-var">me</span> = {',
    "  " + key("name") + ": " + quote(profile.name) + ",",
    "  " + key("role") + ": " + quote(profile.role) + ",",
    "  " + key("stack") + ": " + list(skillNames) + ",",
    "  " + key("loves") + ": " + list(profile.loves) + ",",
    "  " + key("isLearning") + ': <span class="c-bool">true</span>,',
    "};",
  ];

  document.getElementById("code-card").innerHTML = lines.join("\n");
}

buildCodeCard();

// ----- Build the other sections -----
Skills.render(
  document.getElementById("skill-tabs"),
  document.getElementById("skills-grid"),
  profile.skills
);

Projects.render(document.getElementById("projects-grid"), profile.projects);

Contact.setup(profile);