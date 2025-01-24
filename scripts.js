function adicionarTarefa() {
    let valorDoInput = document.querySelector("input").value;

    if (valorDoInput.trim() !== "") {
        let li = document.createElement("li");
        li.innerHTML = valorDoInput + ' <span onclick="deletarTarefa(this)">❌</span>';
        document.querySelector("ul").appendChild(li);

        document.querySelector("input").value = ""; 
    }
}

function deletarTarefa(elemento) {
    elemento.parentElement.remove(); 
}