// Validación del formulario de contacto + mensaje de confirmación.
// Nota: no hay backend; para recibir los mensajes, envía `datos` a un servicio
// (Formspree, Netlify Forms, un endpoint propio) donde se indica abajo.
const form = document.getElementById("form-contacto") as HTMLFormElement | null;
const confirmacion = document.getElementById("confirmacion") as HTMLElement | null;

type Campo = "nombre" | "correo" | "mensaje";
const reglas: Record<Campo, (v: string) => string> = {
  nombre: (v) => (v.length < 2 ? "Escribe tu nombre (mínimo 2 caracteres)." : ""),
  correo: (v) =>
    !v ? "Escribe tu correo." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Escribe un correo válido, por ejemplo nombre@correo.cl." : "",
  mensaje: (v) => (v.length < 10 ? "Cuéntanos un poco más (mínimo 10 caracteres)." : ""),
};

const validar = (campo: Campo): boolean => {
  const input = form!.elements.namedItem(campo) as HTMLInputElement | HTMLTextAreaElement;
  const error = reglas[campo](input.value.trim());
  document.getElementById(`err-${campo}`)!.textContent = error;
  input.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
};

if (form && confirmacion) {
  (Object.keys(reglas) as Campo[]).forEach((c) => {
    const el = form.elements.namedItem(c) as HTMLElement;
    el.addEventListener("blur", () => validar(c));
    el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") validar(c); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const resultados = (Object.keys(reglas) as Campo[]).map(validar);
    if (resultados.includes(false)) {
      (form.querySelector("[aria-invalid=true]") as HTMLElement | null)?.focus();
      return;
    }
    // const datos = Object.fromEntries(new FormData(form)); // → enviar aquí a tu servicio
    form.classList.add("hidden");
    confirmacion.classList.remove("hidden");
    confirmacion.focus();
  });

  document.getElementById("enviar-otro")?.addEventListener("click", () => {
    form.reset();
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
    confirmacion.classList.add("hidden");
    form.classList.remove("hidden");
    (form.elements.namedItem("nombre") as HTMLElement).focus();
  });
}
