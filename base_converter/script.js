function main() {
    let a = document.getElementById("Main-number").value;
    let b = Number(document.getElementById("Radix-Main-number").value);
    let c = Number(document.getElementById("Radix-converted-number").value);

    if (b < 2 || b > 36 || c < 2 || c > 36) {
        alert("Not A Valid Radix");
        return;
    }

    let parts = a.split(".");
    let num = parseInt(parts[0], b);

    if (parts.length > 1)
        num += parseInt(parts[1], b) / Math.pow(b, parts[1].length);

    let y = num.toString(c);

    document.getElementById("decimal-to").innerHTML = "Answer=" + y;
}