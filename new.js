function printnum() {
    var num = document.getElementById('uservalue').value;

    var result = document.getElementById('answers');

    for(let i = 1; i <= num; i++) {
        result.innerHTML += i + "<br>";
    }
    return false
}