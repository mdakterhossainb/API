const tablebody = document.getElementById("tablebody");
const datatable = document.getElementById("datatable");
const loading = document.getElementById("loading");

function fetchdata(params) {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .then((data) => {
        loading.classList.add("d-none");
        datatable.classList.remove("d-none");
        data.reverse().forEach((post) => {
            const row = `
        <tr>
            <td><h1>${post.id}</h1> </td>
            <td><h5>${post.title}</h5> </td>
            <td><h6>${post.body}</h6> </td>            
        </tr>
    `;
            tablebody.innerHTML = row + tablebody.innerHTML;
        });
    });
}
fetchdata();
const xhr = new XMLHttpRequest();
