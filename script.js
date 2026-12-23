async function getData() {
  const library = document.querySelector(".library");
  const pagination = document.querySelector(".pagination");
  const figure = document.createElement("figure");
  const img = document.createElement("img");
  const caption = document.createElement("caption");
  figure.append(img, caption);

  const url = new URL(window.location.href);
  console.log(url);

  let currentPage = url.searchParams.get("page") || 1;
  console.log(currentPage);

  const res = await fetch("https://rickandmortyapi.com/api/character/");
  const data = await res.json();

  const arrayRange = (start, stop, step) =>
    Array.from(
      { length: Math.ceil((stop - start) / step) },
      (_, i) => start + i * step
    );

  let start = (currentPage - 1) * 6;
  let end = start + 6;

  let range = arrayRange(start + 1, end + 1, 1);
  console.log(range);

  const newRes = await fetch(
    `https://rickandmortyapi.com/api/character/${[...range]}`
  );
  const newData = await newRes.json();

  // let allCharacters = newData.results;
  let characters = newData;

  console.log(characters);

  // if (characters.length < 6) {
  // }
  let totalPage = data.info.count / 6;
  // let next = data.info.next;
  // let prev = data.info.prev;

  characters.forEach((element) => {
    const temp = figure.cloneNode(true);
    const img = temp.querySelector("img");
    const caption = temp.querySelector("caption");
    img.setAttribute("src", element.image);
    img.setAttribute("alt", element.name.toLowerCase().replaceAll(" ", "-"));
    caption.textContent = element.name;
    library.append(temp);
  });

  for (let i = 0; i < totalPage; i++) {
    const a = document.createElement("a");

    a.setAttribute("href", url.origin, url.pathname, "?page=", i + 1);
    a.textContent = i + 1;
    pagination.append(a);
  }
}

try {
  getData();
} catch (error) {}
