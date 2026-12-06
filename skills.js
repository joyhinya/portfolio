/* ==========================================================
   skills.js — draws the skill tiles and the filter buttons.
   ========================================================== */

const Skills = {
  groups: [
    { id: "all", label: "All" },
    { id: "web", label: "Web" },
    { id: "data", label: "Data" },
    { id: "programming", label: "Programming" },
  ],

  render(tabsEl, gridEl, skills) {
    const tabButtons = [];

    // Draw the tiles that belong to one group
    function draw(groupId) {
      gridEl.innerHTML = "";

      const visible = skills.filter(function (skill) {
        return groupId === "all" || skill.groups.includes(groupId);
      });

      visible.forEach(function (skill) {
        const tile = el("article", "skill");
        tile.dataset.group = skill.groups[0]; // CSS reads this to pick the colour
        tile.appendChild(el("p", "skill-group", skill.groups.join(", ")));
        tile.appendChild(el("h3", "", skill.name));
        tile.appendChild(el("p", "", skill.note));
        gridEl.appendChild(tile);
      });
    }

    // Highlight the chosen tab, un-highlight the rest
    function markActive(groupId) {
      tabButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.dataset.group === groupId);
      });
    }

    // One button per group
    Skills.groups.forEach(function (group) {
      const btn = el("button", "tab", group.label);
      btn.type = "button";
      btn.dataset.group = group.id;

      btn.addEventListener("click", function () {
        markActive(group.id);
        draw(group.id);
      });

      tabButtons.push(btn);
      tabsEl.appendChild(btn);
    });

    // Start by showing everything
    markActive("all");
    draw("all");
  },
};