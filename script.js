const menuButton =
document.getElementById("menu-button");

const navMenu =
document.getElementById("nav-menu");

menuButton.addEventListener("click",
    function () {
        navMenu.classList.toggle("show");
    });

    const contactForm =
    document.getElementById("contact-form");
    contactForm.addEventListener("submit",
        function (event) {
        event.preventDefault();

            const name =
            document.getElementById("name").value;

            const email =
    document.getElementById("email").value;

    const message =
    document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {

        alert("Please fill  in all the fields.");
    } else {
        alert("Thank you! Your message has been submitted.");
        contactForm.requestFullscreen();
    }

    });