import debounce from "lodash.debounce";
import fetchCountries from "./fetchCountries.js";
import { alert } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

const searchInput = document.querySelector("#search-box");
const resultsContainer = document.querySelector("#country-container");

searchInput.addEventListener("input", debounce(handleSearch, 500));

function handleSearch(event) {
  const query = event.target.value.trim();

  if (!query) {
    resultsContainer.innerHTML = "";
    return;
  }

  fetchCountries(query)
    .then((countryList) => {
      if (countryList.length > 10) {
        alert({ text: "MANY COUNTRIES, MORE LETTERS!!!😡" });
        resultsContainer.innerHTML = "";
        return;
      }

      if (countryList.length >= 2 && countryList.length <= 10) {
        showCountryList(countryList);
        return;
      }

      if (countryList.length === 1) {
        showCountryInfo(countryList[0]);
      }
    })
    .catch(() => {
      alert({ text: "SEARCH ERROR!!!😡" });
      resultsContainer.innerHTML = "";
    });
}

function showCountryList(list) {
  const markup = list.map((country) => `<p>${country.name}</p>`).join("");
  resultsContainer.innerHTML = markup;
}

function showCountryInfo(countryData) {
  resultsContainer.innerHTML = `
    <h2>${countryData.name}</h2>
    <p><b>capital:</b> ${countryData.capital}</p>
    <p><b>population:</b> ${countryData.population}</p>
    <p><b>languages:</b> ${countryData.languages
      .map((lang) => lang.name)
      .join(", ")}</p>
    <img src="${countryData.flag}" alt="${countryData.name}" width="300"/>
  `;
}
