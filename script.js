// Botón de contacto
document.getElementById("btnContacto").addEventListener("click", () => {
    document.getElementById("contacto").scrollIntoView({
        behavior: "smooth"
    });
});

// Formulario
document.getElementById("formContacto").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("mensajeForm").textContent =
        "Gracias por tu consulta. Nos contactaremos a la brevedad.";
    this.reset();
});
