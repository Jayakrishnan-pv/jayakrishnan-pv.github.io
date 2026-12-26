// Delegate so the controls also work after a Next.js navigation.
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "view-resume") document.getElementById("resume").showModal();
  if (button.id === "print-resume") window.print();
});
