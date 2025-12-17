// Iniciar animações de entrada
AOS.init({
  duration: 1000,
  once: true,
});

// Ano automático no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Interação na foto
const profileImg = document.getElementById("profile-img");
profileImg.addEventListener("click", () => {
  profileImg.classList.toggle("ring-4");
  profileImg.classList.toggle("ring-indigo-400");
  console.log("Usuário interagiu com a foto de perfil.");
});
