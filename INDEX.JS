// const dd = document.querySelector(".alert");
// dd.addEventListener("click", () => {
//     const inputfild = document.querySelector("#inputfild");
//     console.log(inputfild.value);
// });
// const dd = document.querySelector(".update");
// dd.addEventListener("click", () => {
//     const inputfild = document.querySelector(".inputfild");
//     const inputfildvalue = inputfild.value;
//     const para = document.querySelector(".para");
//     para.innerHTML = inputfildvalue;
// });
// const update = document.querySelector(".update");
// update.addEventListener("click", () => {
//     const inputfield = document.querySelector(".inputfield");
//     const inputfieldvalue = inputfield.value;
//     const para = document.querySelector(".para");
//     para.innerHTML = inputfieldvalue;
// });
// const update = document.querySelector(".update");
// update.addEventListener("click", () => {
//     const inputfield = document.querySelector(".inputfield");

//     const inputfieldvalue = inputfield.value;

//     const para = document.querySelector(".para");
//     para.innerHTML = inputfieldvalue;
// });

// const update = document.querySelector(".update");
// update.addEventListener("click", () => {
//     const inputfield = document.querySelector(".inputfield");
//     const inputfieldvalue = inputfield.value;
//     const para = document.querySelector(".para");
//     para.innerHTML = inputfieldvalue;
// });
// const commentbtn = document.querySelector(".commentbtn");

// commentbtn.addEventListener("click", () => {
//     const textarea = document.querySelector("#textarea");
//     const textareavalue = textarea.value;

//     const commentplace = document.querySelector(".commentplace");
//     const makehtag = document.createElement("h4");
//     makehtag.innerHTML = textareavalue;
//     commentplace.appendChild(makehtag);
// });
// const commentbtn = document.querySelector(".commentbtn");
// commentbtn.addEventListener("click", () => {
//     const textarea = document.querySelector(".textarea");
//     const textareavalue = textarea.value;
//     const commentplace = document.querySelector(".commentplace");
//     const makehtag = document.createElement("h1");
//     makehtag.style.backgroundColor = "teal";
//     makehtag.innerHTML = textareavalue;
//     commentplace.appendChild(makehtag);
//     textarea.value = "";
// });

// const menutag = document.querySelector(".menu");
// const li = document.createElement("li");
// li.textContent = "first";
// menutag.insertBefore(li, menutag.firstChild);
// const menu = document.querySelector(".menu");
// const li = document.createElement("li");
// li.textContent = "akter";
// menu.insertBefore(li, menu.firstChild);
// const menu = document.querySelector(".menu");
// const li = document.createElement("li");
// li.innerHTML = "this is first";
// menu.insertBefore(li, menu.lastChild);
// const menu = document.querySelector(".menu");
// const list = ["akter", "akter", "akter", "akter", "akter", "akter", "akter", "akter", "akter", "products"];
// const makelist = list.map((item) => {
//     const li = document.createElement("li");
//     li.innerHTML = item;
//     return li;
// });
// menu.append(...makelist);
// function name(params) {
//     document.write('("this is heading tag") 2245...........');
// }
// function myfunction() {
//     document.getElementById("demo").innerHTML = Date();
// }
// a();
// let div = document.createElement("div");
// div.id = "content";
// div.className = "note";
// div.innerHTML = "<p>CreateElement example</p>";

// document.body.appendChild(div);
// create a new div and set its attributes
// let div = document.createElement("div");
// div.id = "content";
// div.className = "note";

// // create a new text node and add it to the div
// let text = document.createTextNode("md. akter hossain");
// div.appendChild(text);

// // add div to the document
// document.body.appendChild(div);
// let div = document.createElement("div");
// div.id = "content";
// div.className = "note";

// // create a new heading and add it to the div
// let h2 = document.createElement("h2");
// h2.textContent = "Add h2 element to the div";
// div.appendChild(h2);

// // add div to the document

// let ul = document.createElement("ul");
// ul.id = "menu";
// li = document.createElement("li");

// li.textContent = "Products";
// ul.appendChild(li);
// document.body.appendChild(ul);

// li.textContent = "About Us";

// // select the ul menu element
// const menu = document.querySelector("#menu");
// menu.appendChild(li);
// const dd = document.createElement("div");
// dd.id = "akter";
// dd.className = "tammat";
// dd.innerHTML = "<p>surma ia a bad lady</p>";
// document.body.appendChild(dd);
// create a new div and set its attributes
// let div = document.createElement("div");
// div.id = "content";
// div.className = "note";

// // create a new text node and add it to the div
// let text = document.createTextNode("CreateElement example");
// div.appendChild(text);

// // add div to the document
// document.body.appendChild(div);
// const Div = document.createElement("div");
// Div.id = "content";
// Div.className = "content";
// const Text = document.createTextNode("this is create text node");
// Div.appendChild(Text);
// document.body.appendChild(Div);
// const ddiv = document.createElement("div");
// const hh1 = document.createElement("h1");
// hh1.innerHTML = "this is heading text";
// ddiv.appendChild(hh1);
// const ttext = document.createTextNode("my name is akter");
// ddiv.appendChild(ttext);
// // document.body.appendChild(ddiv);
// const cul = document.createElement("ul");
// const cli1 = document.createElement("li");
// cli1.innerHTML = "this is li list 1";
// cul.appendChild(cli1);

// const cli2 = document.createElement("li");
// cli2.innerHTML = "this is li list 2";
// cul.appendChild(cli2);

// const cli3 = document.createElement("li");
// cli3.innerHTML = "this is li list 3";
// cul.appendChild(cli3);

// const cli4 = document.createElement("li");
// cli4.innerHTML = "this is li list 4";
// cul.appendChild(cli4);

// const cli5 = document.createElement("li");
// cli5.innerHTML = "this is li list 5";
// cul.appendChild(cli5);

// const cli6 = document.createElement("li");
// cli6.innerHTML = "this is li list 6";
// cul.appendChild(cli6);

// const cli7 = document.createElement("li");
// cli7.innerHTML = "this is li list 7";
// cul.appendChild(cli7);

// cli1.className = "unlisst";
// document.body.appendChild(cul);
// const ddiv = document.createElement("div");
// const ptag = document.createElement("p");
// const ptext = document.createTextNode("this is div tag");
// ddiv.id = "menu";
// ptag.innerHTML = "this is p tag";
// ptag.className = "para";
// ddiv.appendChild(ptag);
// ddiv.appendChild(ptext);
// document.body.appendChild(ddiv);
// const menu = document.querySelector(".menu");
// function createmenu(params) {
//     const dd = document.createElement("li");
//     dd.textContent = params;
//     return dd;
// }
// menu.appendChild(createmenu("mama"));
// menu.appendChild(createmenu("jamal"));
// menu.appendChild(createmenu("kamal"));
// const menu = document.querySelector(".menu");
// const li = document.createElement("li");
// li.textContent = "home";
// menu.insertBefore(li, menu.df);
// const ss = document.querySelector(".menu");
// const ff = document.createElement("li");
// ff.textContent = "<h1>home</h1>";
// ss.insertBefore(ff, ss.rfgsg);
// const a = document.querySelector(".menu");
// const f = document.createElement("h1");
// f.textContent = "bismillah";
// a.insertBefore(f, a.firstChild);
// const menu = document.querySelector(".menu");
// const names = ["akter", "akter", "akter", "jamal", "akter", "akter", "akter", "kamal"];

// const doms = names.map((names) => {
//     const li = document.createElement("li");
//     li.textContent = names;
//     return li;
// });
// menu.append(...doms);
// const menu = document.querySelector(".menu");
// const names = ["akter", "akter", "akter", "akter", "akter", "akter", "akter", "akter", "jamal"];
// function doms(names) {
//     const li = document.createElement("li");
//     li.textContent = names;
//     return li;
// }

// menu.append(...doms);
// function createMachine(name, status) {
//     return {
//         name,
//         status,
//     };
// }
// console.log(createMachine("student name", "jamal"));
// const aaa = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 21, 36, 54, 1002];
// const [a, b, ...d] = aaa;
// console.log(a, b, d);
// import {message} from "./j.js";
// console.log(message);
// export const message = "bismillah";
// class Person {
//     constructor(a, b, c, d) {
//         this.a = a;
//         this.b = b;
//         this.c = c;
//         this.d = d;
//     }
// }
// const pro = new Person("bhola", "dhaka", "city", "kamal");
// console.log(pro);
// const menu = document.querySelector(".menu");
// const lang = ["java", "php", "go", "java", "php", "go", "java", "php", "go", "java", "php", "go"];
// const fragment = document.createDocumentFragment();
// lang.forEach((language) => {
//     const li = document.createElement("li");
//     li.textContent = language;
//     fragment.appendChild(li);
// });
// menu.appendChild(fragment);
// const menu = document.querySelector(".menu");
// const li = document.createElement("li");
// li.textContent = "home page";
// menu.replaceChild(li, menu.firstElementChild);
// const menu = document.querySelector(".menu");

// menu.removeChild(menu.lastElementChild);
// const menu = document.querySelector(".menu");
// let doble = menu.cloneNode(true);
// document.body.appendChild(doble);
// let d = menu.cloneNode(true);
// document.body.appendChild(d);
// let f = menu.cloneNode(true);
// document.body.appendChild(f);
// const menu = document.querySelector(".menu");
// const list = ["jamal", "  kamal", "jamal", "  kamal", "jamal", "  akter"];
// const aaa = list.map((item) => {
//     const li = document.createElement("li");
//     li.textContent = item;
//     return li;
// });
// menu.append(...aaa);
// function ddd(params) {
//     fetch("http://127.0.0.1:5500/api.txt")
//     .then((Response) => Response.text())
//     .then((data) => {
//         document.querySelector(".para").textContent = data;
//     });
// }

// function ddd() {
//     const url = "https://jsonplaceholder.typicode.com/photos";
//     fetch(url)
//     .then((res) => res.json())
//     .then((data) => nf(data));
// }
// function nf(data) {
//     console.log(data);

//     const container = document.querySelector(".con");
//     for (const post of data) {
//         const div = document.createElement("div");
//         div.style.backgroundColor = "green";
//         div.style.color = "blue";
//         div.style.borderRadius = "11px";
//         div.style.padding = "15px";
//         div.style.margin = "15px";
//         div.innerHTML = `
//         <h1>title : ${post.title} </h1>
//         <img src="${post.thumbnailUrl}"/>
        
//         `;
//         container.appendChild(div);
//     }
// }
