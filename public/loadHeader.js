function loadHeader(customText = "") {
    fetch("header.html")
        .then(response => response.text())
        .then(data => {
            document.body.insertAdjacentHTML("afterbegin", data);
            if (customText) {
                // Append custom text to h2 if provided
                const headerH2 = document.querySelector(".header h2");
                headerH2.textContent += customText;
            }
        })
        .catch(error => console.error("Error loading header:", error));
}
