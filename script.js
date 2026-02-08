function scrollToSection() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}

function changeTheme() {
    document.body.classList.toggle("light-mode");
}
