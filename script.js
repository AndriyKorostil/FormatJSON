  const bookmarkInput = document.getElementById("bookmarkInput");
    const addBookmarkBtn = document.getElementById("addBookmarkBtn");
    const bookmarkList = document.getElementById("bookmarkList");

    let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

    function renderBookmarks() {
      bookmarkList.innerHTML = "";
      bookmarks.forEach((bookmark, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="${bookmark}" target="_blank">${bookmark}</a>
                        <button class="delete">Видалити</button>`;
        li.querySelector(".delete").addEventListener("click", () => {
          bookmarks.splice(index, 1);
          localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
          renderBookmarks();
        });
        bookmarkList.appendChild(li);
      });
    }

    addBookmarkBtn.addEventListener("click", () => {
      const url = bookmarkInput.value.trim();
      if (url) {
        bookmarks.push(url);
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
        renderBookmarks();
        bookmarkInput.value = "";
      }
    });

    renderBookmarks();

    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const saveBtn = document.getElementById("saveBtn");

    usernameInput.value = localStorage.getItem("username") || "";
    passwordInput.value = localStorage.getItem("password") || "";

    saveBtn.addEventListener("click", () => {
      localStorage.setItem("username", usernameInput.value);
      localStorage.setItem("password", passwordInput.value);
      alert("Дані збережено!");
    });

    const products = [
      { id: 1, name: 'Laptop', price: 1500, description: 'A high-performance laptop for all your needs.' },
      { id: 2, name: 'Smartphone', price: 700, description: 'A modern smartphone with an excellent camera.' },
      { id: 3, name: 'Headphones', price: 200, description: 'Noise-cancelling headphones for better focus.' },
    ];

    const productsDiv = document.getElementById("products");
    const searchInput = document.getElementById("search");

    function renderProducts(filteredProducts) {
      let html = '<ul class="product-list">';
      filteredProducts.forEach(p => {
        html += `<li class="product-item">
                  <h2 class="name">${p.name}</h2>
                  <p class="price">Price: $${p.price}</p>
                  <p class="description">${p.description}</p>
                 </li>`;
      });
      html += '</ul>';
      productsDiv.innerHTML = html;
    }

    renderProducts(products);

    searchInput.addEventListener("input", () => {
      const query = searchInput.value.toLowerCase();
      const filtered = products.filter(p => p.name.toLowerCase().includes(query));
      renderProducts(filtered);
    });