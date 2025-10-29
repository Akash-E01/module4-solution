document.addEventListener("DOMContentLoaded", function () {
  var homeLink = document.getElementById("homeLink");
  var menuLink = document.getElementById("menuLink");

  homeLink.addEventListener("click", function (event) {
    event.preventDefault();
    document.querySelector("#main-content").innerHTML = `
      <div class="text-center p-4 bg-light rounded shadow-sm">
        <h2>Welcome to Food, LLC</h2>
        <p>Click "Menu Categories" above to explore our delicious offerings!</p>
      </div>`;
  });

  menuLink.addEventListener("click", function (event) {
    event.preventDefault();
    $dc.loadMenuCategories();
  });
});
