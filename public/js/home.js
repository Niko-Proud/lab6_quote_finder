document.querySelector("#searchByKeywordForm").addEventListener("submit", validateKeyword);

function validateKeyword(){
    let keyword = document.querySelector("input[name=keyword]").value;
    // alert(keyword);
    if(keyword.length < 3){
        let warning = document.createElement("div");
        warning.className = "text-white bg-danger";
        warning.innerHTML = "Keyword Must Be At Least 3 Characters.";
        document.getElementById("searchByKeywordForm").appendChild(warning);
        event.preventDefault(); //Prevents the form from being submitted by default
    }
}