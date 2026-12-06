/* ==========================================================
   contact.js — email, copy button and the three link buttons.
   ========================================================== */

const Contact = {
  setup(profile) {
    // Email: show it, and make it open the visitor's email app when clicked
    const emailLink = document.getElementById("email-link");
    emailLink.textContent = profile.email;
    emailLink.href = "mailto:" + profile.email;

    // Copy button
    const copyBtn = document.getElementById("copy-btn");
    copyBtn.addEventListener("click", function () {
      navigator.clipboard
        .writeText(profile.email)
        .then(function () {
          copyBtn.textContent = "Copied!";
          setTimeout(function () {
            copyBtn.textContent = "Copy";
          }, 1500);
        })
        .catch(function () {
          copyBtn.textContent = "Select and copy";
        });
    });

    // The three link buttons
    document.getElementById("link-cv").href = profile.links.cv;
    document.getElementById("link-linkedin").href = profile.links.linkedin;
    document.getElementById("link-github").href = profile.links.github;
  },
};