function predictPrice() {

    let size = Number(document.getElementById("size").value);

    let rate = Number(document.getElementById("location").value);

    let result = document.getElementById("result");

    if (size <= 0 || !Number.isFinite(size)) {
        result.innerHTML = "Please enter a valid house size.";
        return;
    }

    let price = size * rate;

    let formattedPrice = price.toLocaleString("en-IN");

    result.innerHTML =
        "Estimated House Price: ₹" + formattedPrice;
}