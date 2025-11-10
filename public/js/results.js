$("#closeModal").addEventListener("click", () => { $("#authorModal").close() })

let authorLinks = document.querySelectorAll(".authors");

for (let link of authorLinks) {
    link.addEventListener("click", getAuthorInfo);
}

// this will only grab the first "a" tag that it finds
// document.querySelector("a").addEventListener("click", getAuthorInfo);
// Instead use:
// document.querySelectorAll("a").addEventListener("click", getAuthorInfo);
//this will grab an array of all the "a" tags that we'll need to traverse

//event listener
$(".authors").addEventListener("click", getAuthorInfo);

function $(selector) {
    return document.querySelector(selector);
}

async function getAuthorInfo() {
    let authorId = this.getAttribute("authorId");
    let url = "api/authors/" + authorId;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    $("#authorName").textContent = data[0].firstName + " " + data[0].lastName + " (" + data[0].sex + ")";
    //converting our data into a date object so it can be displayed nicer
    let dob = new Date(data[0].dob);
    let dod = new Date(data[0].dob);
    $("#author_Born_Died").textContent = "(" + dob.toLocaleDateString() + " - " + dod.toLocaleDateString() + ")";
    $("#author_country").textContent = data[0].country;
    $("#authorImage").src = data[0].portrait;
    $("#author_job").textContent = data[0].profession;
    $("#author_bio").textContent = data[0].biography;
    $("#authorModal").showModal();
}
