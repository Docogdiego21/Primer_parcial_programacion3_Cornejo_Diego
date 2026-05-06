import { login, getUser } from "../../../utils/auth";
import type { Role } from "../../../utils/auth";

// If already logged in, redirect
const existing = getUser();
if (existing) {
  redirect(existing.role);
}

function redirect(role: Role) {
  if (role === "admin") {
    window.location.href = "../../admin/home/admin.html";
  } else {
    window.location.href = "../../store/home/home.html";
  }
}

function showToast(msg: string, type: "success" | "error" = "success") {
  const container = document.getElementById("toasts")!;
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

document.getElementById("btn-login")!.addEventListener("click", () => {
  const email = (document.getElementById("email") as HTMLInputElement).value.trim();
  const password = (document.getElementById("password") as HTMLInputElement).value;
  const role = (document.querySelector('input[name="role"]:checked') as HTMLInputElement).value as Role;

  let valid = true;
  const emailErr = document.getElementById("email-error")!;
  const passErr = document.getElementById("pass-error")!;

  emailErr.style.display = "none";
  passErr.style.display = "none";

  if (!email || !email.includes("@")) {
    emailErr.style.display = "block";
    valid = false;
  }
  if (!password) {
    passErr.style.display = "block";
    valid = false;
  }

  if (!valid) return;

  login(email, password, role);
  showToast("¡Bienvenido/a! Redirigiendo...", "success");
  setTimeout(() => redirect(role), 800);
});

// Allow Enter key
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.getElementById("btn-login")!.click();
  }
});
