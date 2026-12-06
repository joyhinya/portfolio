/* ==========================================================
   projects.js — draws one card for every project in data.js.
   ========================================================== */

const Projects = {
  render(gridEl, projects) {
    projects.forEach(function (project) {
      const card = el("article", "project");
      card.appendChild(el("div", "project-bar"));

      const body = el("div", "project-body");
      body.appendChild(el("h3", "", project.title));
      body.appendChild(el("p", "", project.description));

      const link = el("a", "project-link", "View on GitHub");
      link.href = project.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      body.appendChild(link);

      const tags = el("div", "tags");
      project.tech.forEach(function (name) {
        tags.appendChild(el("span", "tag", name));
      });
      body.appendChild(tags);

      card.appendChild(body);
      gridEl.appendChild(card);
    });
  },
};