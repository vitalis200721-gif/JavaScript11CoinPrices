const API_URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=eur";
const container = document.getElementById("crypto-container");

fetch(API_URL)
  .then(response => {
    if (!response.ok) throw new Error("Failed to fetch cryptocurrencies");
    return response.json();
  })
  .then(cryptos => {
    // Rikiuoti abėcėlės tvarka pagal pavadinimą
    cryptos.sort((a, b) => a.name.localeCompare(b.name));

    container.innerHTML = ""; // išvalyti container

    cryptos.forEach(crypto => {
      const card = document.createElement("div");
      card.classList.add("crypto-card");

      const price = Number(crypto.current_price) || 0;

      // console log kiekvienai kriptovaliutai
      console.log(crypto.name, price);

      // Spalvos pagal kainą
      if (price > 100) {
        card.classList.add("gold");
      } else {
        card.classList.add("silver");
      }

      const logo = crypto.image || "https://via.placeholder.com/50";

      card.innerHTML = `
        <img src="${logo}" alt="${crypto.name}" class="crypto-logo">
        <h2>${crypto.name}</h2>
        <p>Price: €${price.toLocaleString()}</p>
      `;

      // Click event
      card.addEventListener("click", () => console.log(crypto.name));

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.error(error);
    container.innerHTML = "<p>Unable to load cryptocurrencies.</p>";
  });



