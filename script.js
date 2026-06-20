document.getElementById("formulario").addEventListener("submit", function(e){

    e.preventDefault();

    let password = document.getElementById("password").value;
    let mensaje = document.getElementById("mensaje");

    // Mínimo 8 caracteres, al menos una letra y un número
    let expresion = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    if(!expresion.test(password)){
        mensaje.style.color = "red";
        mensaje.textContent =
        "La contraseña debe tener mínimo 8 caracteres, una letra y un número.";
        return;
    }

    mensaje.style.color = "green";
    mensaje.textContent = "✓ Registro realizado correctamente.";
});