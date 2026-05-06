import { login } from "../../../utils/auth";

function showToast(msg: string, type: "success" | "error" = "success") {
  const container = document.getElementById("toasts")!;
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

document.getElementById("btn-register")!.addEventListener("click", () => {
  const email = (document.getElementById("email") as HTMLInputElement).value.trim();
  const password = (document.getElementById("password") as HTMLInputElement).value;

  let valid = true;
  const emailErr = document.getElementById("email-error")!;
  const passErr = document.getElementById("pass-error")!;
  emailErr.style.display = "none";
  passErr.style.display = "none";

  if (!email || !email.includes("@")) { emailErr.style.display = "block"; valid = false; }
  if (password.length < 4) { passErr.style.display = "block"; valid = false; }

  if (!valid) return;

  login(email, password, "client");
  showToast("¡Cuenta creada! Redirigiendo...", "success");
  setTimeout(() => { window.location.href = "../../store/home/home.html"; }, 800);
});
