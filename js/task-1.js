const categs = document.querySelector("#categories").children;
console.log(`Number of categories: ${categs.length}`);
for (const item of categs) {
    console.log(`Category: ${item.querySelector("h2").textContent}`);
    console.log(`Elements: ${item.querySelector("ul").children.length}`);
}
