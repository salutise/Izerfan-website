(() => {
  const form = document.querySelector("[data-project-contact]");
  if (!form) return;

  const feedback = form.querySelector(".contact-feedback");
  const draftLink = form.querySelector(".contact-draft-link");

  function makeDraft() {
    const fields = new FormData(form);
    const name = String(fields.get("name") || "").trim();
    const email = String(fields.get("email") || "").trim();
    const company = String(fields.get("company") || "").trim();
    const project = String(fields.get("project") || "").trim();
    const subject = [form.dataset.subject, company || name].filter(Boolean).join(" — ");
    const signature = [name, company, email].filter(Boolean).join("\r\n");
    const message = project.replace(/\r\n|\r|\n/g, "\r\n") + "\r\n\r\n" + signature;
    return form.getAttribute("action") + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(message);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    draftLink.href = makeDraft();
    feedback.hidden = false;
    window.location.href = draftLink.href;
  });

  form.addEventListener("input", () => {
    feedback.hidden = true;
  });
})();
