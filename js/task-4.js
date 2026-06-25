const form = document.querySelector(".login-form");
form.addEventListener("submit", handlerSubmit);

function handlerSubmit(e) {
    e.preventDefault();
    const elements = e.target.elements;
    elements.email.value = elements.email.value.trim();
    elements.password.value = elements.password.value.trim();

    if (!elements.password.value || !elements.email.value) {
        alert("All form fields must be filled in");
        return;
    }
        

    const infa = {
        email: elements.email.value,
        password: elements.password.value

    }

    console.log(infa);

    e.target.reset();
}
