function addbook() {
    let title=document.getElementById("title").value;
    let auteur=document.getElementById("auteur").value;
    let pub=document.getElementById("pub").value;
    let writ=document.getElementById("writ").value;
    let sumry=document.getElementById("sumry").value;
    let doc=document.getElementById("doc").value;

    let book=document.createElement('div');
    book.className="booksh";

    book.innerHTML=`
    <h3>${title}</h3>
    <p><b>Auteur :</b> ${auteur} </p>
    <p><b>Date de publication :</b> ${pub}</p>
    <p><b>Written Date :</b> ${writ}</p>
    <p><b>Short Summary :</b> ${sumry}</p>
    <a href="${doc}">=>Document</a><br>
    <button class="delet" onclick="deletBook(this)">Delete</button>
    `
    document.getElementById("books").appendChild(book);

}

function deletBook(button) {
    button.parentElement.remove();
}