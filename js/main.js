document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-contacto");
  const btnEnviar = document.getElementById("btn-enviar-form");
  const estadoForm = document.getElementById("estado-form");

  if (!form || !btnEnviar || !estadoForm) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const datos = new FormData(form);
    btnEnviar.disabled = true;
    btnEnviar.textContent = "ENVIANDO...";
    estadoForm.textContent = "";

    try {
      const respuesta = await fetch(form.action, {
        method: form.method || "POST",
        body: datos,
        headers: {
          Accept: "application/json"
        }
      });

      if (respuesta.ok) {
        form.reset();
        estadoForm.textContent = "Mensaje enviado correctamente. ¡Gracias por escribir!";
      } else {
        estadoForm.textContent = "No se pudo enviar el mensaje. Revisa los datos o inténtalo de nuevo.";
      }
    } catch {
      estadoForm.textContent = "Error de conexión al enviar el mensaje.";
    } finally {
      btnEnviar.disabled = false;
      btnEnviar.textContent = "ENVIAR MENSAJE";
    }
  });
});