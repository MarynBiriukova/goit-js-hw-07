const outName = document.querySelector("#name-output");
const userName = document.querySelector("#name-input");

userName.addEventListener("input", handleInput);

function handleInput(e) {
    outName.textContent = (e.target.value).trim() ?
        (e.target.value).trim() : "Anonymous";
}


