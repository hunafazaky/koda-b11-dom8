// Get important Element
const pagination = document.querySelector(".pagination");
const library = document.querySelector(".library");
const img = document.createElement("img");
const figure = document.createElement("figure");
const caption = document.createElement("caption");
figure.append(img, caption);

// Get current URL and page
const url = new URL(window.location.href);
let currentPage = url.searchParams.get("page") || 1;
let search = url.searchParams.get("search");

async function getAllData() {
  // Get global data
  const res = await fetch("https://rickandmortyapi.com/api/character/");
  const data = await res.json();

  // Config
  const limit = 6;
  let totalPage = Math.ceil(data.info.count / limit);

  // Function to create an array from range
  const range = Array.from(
    [1, 2, 3, 4, 5, 6],
    (num) => num + (currentPage - 1) * limit
  );

  // Fetch data for current page
  const currentDataRes = await fetch(
    `https://rickandmortyapi.com/api/character/${[...range]}`
  );
  const characters = await currentDataRes.json();

  // Display all characters
  characters.forEach((element) => {
    const temp = figure.cloneNode(true);
    const img = temp.querySelector("img");
    const caption = temp.querySelector("caption");
    img.setAttribute("src", element.image);
    img.setAttribute("alt", element.name.toLowerCase().replaceAll(" ", "-"));
    caption.textContent = element.name;
    library.append(temp);
  });

  // Set pagination
  const aTemp = document.createElement("a");
  if (parseInt(currentPage) < 4) {
    for (let i = 1; i < 6; i++) {
      const a = aTemp.cloneNode("a");
      a.setAttribute("href", url.origin + url.pathname + "?page=" + i);
      a.textContent = i;
      if (i === parseInt(currentPage)) a.classList.add("active");
      pagination.append(a);
    }
    const a = aTemp.cloneNode("a");
    a.setAttribute("href", url.origin + url.pathname + "?page=" + totalPage);
    a.textContent = totalPage;
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    pagination.append(a);
  } else if (parseInt(currentPage) > totalPage - 3) {
    const a = aTemp.cloneNode("a");
    a.setAttribute("href", url.origin + url.pathname + "?page=1");
    a.textContent = 1;
    pagination.append(a);
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    for (let i = totalPage - 4; i <= totalPage; i++) {
      const a = aTemp.cloneNode("a");
      a.setAttribute("href", url.origin + url.pathname + "?page=" + i);
      a.textContent = i;
      if (i === parseInt(currentPage)) a.classList.add("active");
      pagination.append(a);
    }
  } else {
    const first = aTemp.cloneNode("a");
    first.setAttribute("href", url.origin + url.pathname + "?page=1");
    first.textContent = 1;
    pagination.append(first);
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    for (
      let i = parseInt(currentPage) - 1;
      i <= parseInt(currentPage) + 1;
      i++
    ) {
      const a = aTemp.cloneNode("a");
      a.setAttribute("href", url.origin + url.pathname + "?page=" + i);
      a.textContent = i;
      if (i === parseInt(currentPage)) a.classList.add("active");
      pagination.append(a);
    }
    const last = aTemp.cloneNode("a");
    last.setAttribute("href", url.origin + url.pathname + "?page=" + totalPage);
    last.textContent = totalPage;
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    pagination.append(last);
  }
}

async function getSearched() {
  // Fetch data for current page
  const data = await fetch(
    `https://rickandmortyapi.com/api/character?name=${search}&page=${currentPage}`
  );
  const characters = await data.json();

  // Config
  const limit = 6;
  let totalPage = Math.ceil(characters.info.count / limit);

  console.log(characters);

  // Display all characters
  characters.results.forEach((element) => {
    const temp = figure.cloneNode(true);
    const img = temp.querySelector("img");
    const caption = temp.querySelector("caption");
    img.setAttribute("src", element.image);
    img.setAttribute("alt", element.name.toLowerCase().replaceAll(" ", "-"));
    caption.textContent = element.name;
    library.append(temp);
  });

  // Set pagination
  const aTemp = document.createElement("a");
  if (parseInt(currentPage) < 4) {
    for (let i = 1; i < 6; i++) {
      const a = aTemp.cloneNode("a");
      a.setAttribute(
        "href",
        `${(url.origin, url.pathname)}?search=${search}&page=${i}`
      );
      a.textContent = i;
      if (i === parseInt(currentPage)) a.classList.add("active");
      pagination.append(a);
    }
    const a = aTemp.cloneNode("a");
    a.setAttribute(
      "href",
      `${(url.origin, url.pathname)}?search=${search}&page=${totalPage}`
    );
    a.textContent = totalPage;
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    pagination.append(a);
  } else if (parseInt(currentPage) > totalPage - 3) {
    const a = aTemp.cloneNode("a");
    a.setAttribute(
      "href",
      `${(url.origin, url.pathname)}?search=${search}&page=1`
    );
    a.textContent = 1;
    pagination.append(a);
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    for (let i = totalPage - 4; i <= totalPage; i++) {
      const a = aTemp.cloneNode("a");
      a.setAttribute(
        "href",
        `${(url.origin, url.pathname)}?search=${search}&page=${i}`
      );
      a.textContent = i;
      if (i === parseInt(currentPage)) a.classList.add("active");
      pagination.append(a);
    }
  } else {
    const first = aTemp.cloneNode("a");
    first.setAttribute(
      "href",
      `${(url.origin, url.pathname)}?search=${search}&page=1`
    );
    first.textContent = 1;
    pagination.append(first);
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    for (
      let i = parseInt(currentPage) - 1;
      i <= parseInt(currentPage) + 1;
      i++
    ) {
      const a = aTemp.cloneNode("a");
      a.setAttribute(
        "href",
        `${(url.origin, url.pathname)}?search=${search}&page=${i}`
      );
      a.textContent = i;
      if (i === parseInt(currentPage)) a.classList.add("active");
      pagination.append(a);
    }
    const last = aTemp.cloneNode("a");
    last.setAttribute(
      "href",
      `${(url.origin, url.pathname)}?search=${search}&page=${totalPage}`
    );
    last.textContent = totalPage;
    pagination.insertAdjacentHTML(
      "beforeend",
      `<span class="icon" aria-hidden="true"></span>`
    );
    pagination.append(last);
  }
}

try {
  if (search) {
    getSearched();
  } else {
    getAllData();
  }
} catch (error) {}
