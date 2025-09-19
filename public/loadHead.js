function loadHead(pageTitle) {
    fetch("head.html")
        .then(response => response.text())
        .then(data => {
            document.head.insertAdjacentHTML("beforeend", data);
            if (pageTitle) {
                document.title = pageTitle;
            }
        })
        .catch(error => console.error("Error loading head:", error));
}
