
const url = "https://jsonplaceholder.typicode.com/todos";

fetch(url).then(res => res.json()).then(data => todo(data));

function todo(todos) {

    let root = document.querySelector(".root");

    let htmltag = "";

    for (let t of todos) {

        htmltag += `
            <div>
                <p>userId: ${t.userId}</p>
                <p>id: ${t.id}</p>
                <p>title: ${t.title}</p>
                <p>completed: ${t.completed}</p>
            </div>
        `;
    }

    root.innerHTML = htmltag;
}
