// 25 line of code
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();
        document.getElementById("input").value = "";

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    for (j = 0; j <= 10; j++) {
         result = `Please Entered Greater Number Than Zero. Your Enter ${input}`
        if (input < 0) { continue }
        else { result = `Please Entered Greater Number Than Zero. Your Enter ${input}` }
        result = `Your Entered ${input} which is greater So. We Display output as ${input} is Greater Number Then zero.`
    }
    result = result
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}