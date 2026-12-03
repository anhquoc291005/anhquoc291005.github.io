// Optional links shown on the corresponding research card.
window.LINKS = {
  "coffee-eeg": { paper: "", video: "", code: "" }
};

// The CV is optional. Link to the PDF once it has been uploaded.
fetch("assets/cv.pdf", { method: "HEAD" }).then(function (response) {
  if (response.ok && (response.headers.get("content-type") || "").includes("application/pdf")) {
    document.querySelectorAll('a[href="#cv"]').forEach(function (link) {
      link.href = "assets/cv.pdf";
    });
    const pdfLink = document.createElement("a");
    pdfLink.href = "assets/cv.pdf";
    pdfLink.textContent = "View CV (PDF)";
    document.getElementById("cv").replaceChildren(pdfLink);
  }
}).catch(function () {
  // The CV placeholder also works when viewing the site offline.
});
