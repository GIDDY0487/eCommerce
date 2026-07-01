let btnEl =
    document.getElementById("btn");

let errorEl =
    document.getElementById("error");

console.log(errorEl);

btnEl.addEventListener("click", function () {
    errorEl.innerText = "Something went wrong, please try again";
});