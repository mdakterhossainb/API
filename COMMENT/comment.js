document.querySelector(".btn").addEventListener("click", () => {
    const textarea = document.querySelector(".textarea");
    const cbvalue = textarea.value;
    const showcomments = document.querySelector(".cp");
    const makeptag = document.createElement("p");
    makeptag.textContent = cbvalue;
    makeptag.style.backgroundColor = "red";
    makeptag.style.borderRadius = "11px";
    makeptag.style.fontSize = "33px";
    makeptag.style.padding = "2rem";
    showcomments.appendChild(makeptag);
    textarea.value = "";
});
