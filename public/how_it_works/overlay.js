// Loads overlay.html into the page, then opens it from the "How It Works" button
(function () {
  const howButton = document.getElementById("howButton");

  // The path is relative to index.html, not to this file
  const loaded = fetch("how_it_works/overlay.html")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      return response.text();
    })
    .then(function (html) {
      document.body.insertAdjacentHTML("beforeend", html);
    });

  howButton.addEventListener("click", function () {
    loaded
      .then(function () {
        document.getElementById("howDialog").showModal();
      })
      .catch(function (error) {
        console.error(error);
        alert("Could not load How It Works. Open the site through a local server.");
      });
  });
})();
