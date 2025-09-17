function sendEmail(event){
    event.preventDefault();

    let params = {
        username: document.getElementById("username").value,
        phone: document.getElementById("telefono").value,
        email: document.getElementById("email").value,
        projectType: document.getElementById("tipo-proyecto").value,
        msg: document.getElementById("msg").value,
        logo: URL("./img/logo.png")
    }

    emailjs.send("service_0jhon8p", "template_szsot9e", params)
        .then(function(response) {
            alert("Mensaje enviado con éxito");
            console.log("SUCCESS", response);
        }, function(error) {
            alert("Hubo un error al enviar el mensaje.");
            console.error("FAILED", error);
        });
}
