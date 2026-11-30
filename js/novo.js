// ===== Página Registrar: câmera + GPS + salvar =====
const form = document.querySelector("#form");
const video = document.querySelector("#video");
const canvas = document.querySelector("#canvas");
const previa = document.querySelector("#previa");
const btnCamera = document.querySelector("#btn-camera");
const btnFoto = document.querySelector("#btn-foto");
const btnGps = document.querySelector("#btn-gps");
const localTexto = document.querySelector("#local-texto");

let stream = null;
let fotoBase64 = "";
let local = "";

// --- Câmera ---
btnCamera.addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    video.srcObject = stream;
    video.hidden = false;
    previa.hidden = true;
    btnFoto.hidden = false;
  } catch (erro) {
    alert("Não foi possível abrir a câmera. Verifique a permissão.");
  }
});

btnFoto.addEventListener("click", () => {
  // reduz a imagem para não encher o armazenamento
  const largura = 480;
  const altura = Math.round(largura * video.videoHeight / video.videoWidth) || 360;
  canvas.width = largura;
  canvas.height = altura;
  canvas.getContext("2d").drawImage(video, 0, 0, largura, altura);
  fotoBase64 = canvas.toDataURL("image/jpeg", 0.7);

  previa.src = fotoBase64;
  previa.hidden = false;
  video.hidden = true;
  btnFoto.hidden = true;
  pararCamera();
});

function pararCamera() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
}

// --- GPS ---
btnGps.addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    alert("Este aparelho não suporta localização.");
    return;
  }
  localTexto.hidden = false;
  localTexto.textContent = "Buscando localização...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      local = pos.coords.latitude.toFixed(5) + ", " + pos.coords.longitude.toFixed(5);
      localTexto.textContent = "📍 " + local;
    },
    () => { localTexto.textContent = "Não consegui pegar a localização. Verifique a permissão."; }
  );
});

// --- Salvar ---
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.querySelector("#nome").value.trim();
  if (!nome) return;

  salvarInseto({
    emoji: "🐛",
    nome: nome,
    cient: document.querySelector("#cient").value.trim(),
    info: document.querySelector("#info").value.trim(),
    foto: fotoBase64,
    local: local
  });

  pararCamera();
  // dá um instante para a notificação sair antes de trocar de página
  setTimeout(() => { window.location.href = "index.html"; }, 300);
});