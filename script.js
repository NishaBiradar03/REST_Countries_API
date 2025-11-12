const countriesContainer = document.querySelector(".countries-container");

fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital")
  .then((res) => res.json())
  .then((data) => {
    console.log(data); // should be array of countries now
    data.forEach((country) => {
      const countryCard = document.createElement("a");
      countryCard.classList.add("country-card");
      countryCard.href = `/country.html?name=${country.name.common}`;
      countryCard.innerHTML = `
        <img src="${country.flags.svg}" alt="${country.name.common}" />
        <div class="card-text">
          <h3 class="card-title">${country.name.common}</h3>
          <p><b>Population: </b>${country.population.toLocaleString("en-IN")}</p>
          <p><b>Region: </b>${country.region}</p>
          <p><b>Capital: </b>${country.capital?.[0] ?? "N/A"}</p>
        </div>
      `;
      countriesContainer.append(countryCard);
    });
  })
  .catch((err) => console.error("Fetch error:", err));
