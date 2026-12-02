document.getElementById("demo-btn")?.addEventListener("click", () => {
  const status = document.getElementById("status");
  if (status) {
    status.textContent = "Protótipo ativo e pronto para demonstração!";
  }
});
