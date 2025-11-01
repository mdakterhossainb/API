// function ddd() {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((res) => res.json())
//     .then((data) => fff(data));
// }
// function fff(data) {
//     const div = document.querySelector(".tag");

//     data.map((a) => {
//         const ptag = document.createElement("h1");
//         ptag.textContent = a.userId;
//         div.appendChild(ptag);
//     });
// }
// function ddd() {
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => child(data));
// }
// function child(data) {
//     const div = document.querySelector(".tag");
//     data.map((a) => {
//         const ptag = document.createElement("h1");
//         ptag.textContent = a.phone;
//         div.appendChild(ptag);
//     });
// }
// function ddd(params) {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((res) => res.json())
//     .then((data) => fff(data));
// }
// function fff(data) {
//     const div = document.querySelector(".tag");
//     data.map((dd) => {
//         const ptag = document.createElement("h1");
//         ptag.textContent = dd.title;
//         div.appendChild(ptag);
//     });
// }
// function ddd(params) {
//     const url = "https://jsonplaceholder.typicode.com/users";
//     fetch(url)
//     .then((f) => f.json())
//     .then((data) => fff(data));
// }
// function fff(data) {
//     const div = document.querySelector(".tag");

//     data.map((data) => {
//         const ptag = document.createElement("h1");
//         ptag.textContent = data.name;
//         div.appendChild(ptag);
//     });
// }
// function a() {
//     const url = "https://jsonplaceholder.typicode.com/users";
//     fetch(url)
//     .then((res) => res.json())
//     .then((d) => fff(d));
// }
// function fff(d) {
//     const div = document.querySelector(".tag");
//     d.map((user) => {
//         const ptag = document.createElement("h1");
//         ptag.textContent = user.phone;
//         div.appendChild(ptag);
//     });
// }

function ddd() {
    const url = "https://jsonplaceholder.typicode.com/photos";
    fetch(url)
    .then((res) => res.json())
    .then((data) => nf(data));
}
function nf(data) {
    console.log(data);

    const container = document.querySelector(".con");
    for (const post of data) {
        const div = document.createElement("div");
        div.style.backgroundColor = "green";
        div.style.color = "blue";
        div.style.borderRadius = "11px";
        div.style.padding = "15px";
        div.style.margin = "15px";
        div.innerHTML = `
        <h1>title : ${post.title} </h1>
        <img src="${post.thumbnailUrl}"/>
        
        `;
        container.appendChild(div);
    }
}
