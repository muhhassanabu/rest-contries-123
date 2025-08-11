 let allCountriesData = [];

document.addEventListener('DOMContentLoaded', () => {
  fetchAPI();

  document.getElementById('search-box').addEventListener('input', filterAndRender);
  document.getElementById('filter-input').addEventListener('change', filterAndRender);

  document.getElementById('toggle-btn').addEventListener('click', () => {
    document.body.classList.toggle('mode2');
  });

  document.querySelector('.countries__container').addEventListener('click', (ev) => {
    const card = ev.target.closest('.country-card');
    if (!card) return;
    const countryName = card.querySelector('h3').textContent;
    const selected = allCountriesData.find(ct => ct.name === countryName);
    if (selected) displayCountryDetail(selected);
  });
});

async function fetchAPI() {
  try {
    const response = await fetch('./data.json');
    const data = await response.json();
    allCountriesData = data;
    updateDOM(allCountriesData);
  } catch (error) {
    console.error('Network Error:', error);
  }
}
function filterAndRender() {
  const searchTerm = document.getElementById('search-box').value.toLowerCase();
  const selectedRegion = document.getElementById('filter-input').value.toLowerCase();

  const filtered = allCountriesData.filter(country => {
    const name = (country.name.common || country.name).toLowerCase();
    const region = country.region.toLowerCase();

    // If searching, ignore region filter
    if (searchTerm) {
      return name.includes(searchTerm);
    }

    // If not searching, filter by region
    return !selectedRegion || region === selectedRegion;
  });

  updateDOM(filtered);
}


function updateDOM(data) {
  const listContainer = document.querySelector('.countries__container');
  const detailContainer = document.querySelector('.main__details');

  detailContainer.style.display = 'none';
  listContainer.style.display = 'grid'; 

  const HTMLContent = data.map(country => `
    <div class="country-card">
      <figure class="country-flag">
        <img src="${country.flags.svg}" alt="Flag of ${country.name}">
      </figure>
      <div class="country-text">
        <h3>${country.name}</h3>
        <div class="country-info">
          <p><b>Population:</b> ${country.population.toLocaleString()}</p>
          <p><b>Region:</b> ${country.region}</p>
          <p><b>Capital:</b> ${country.capital}</p>
        </div>
      </div>
    </div>
  `).join('');

  listContainer.innerHTML = HTMLContent;
}

function displayCountryDetail(selectedCountry) {
  document.querySelector('.countries__container').style.display = 'none';
  const container = document.querySelector('.main__details');
  container.style.display = 'block'
  document.querySelector('.search').style.display = 'none';
  document.getElementById('filter-input').style.display = 'none';

  

  const html = `
    <div class="country__details">
      <article class="details-section">
        <figure>
          <img src="${selectedCountry.flags.svg}" alt="Flag of ${selectedCountry.name}" width="430">
        </figure>
      </article>
      <article class="details-container">
      <div class="wrapper">
       <div class="first">
        <h2>${selectedCountry.name}</h2>
        <ul>
          <li><b>Native Name:</b> ${selectedCountry.nativeName}</li>
          <li><b>Population:</b> ${selectedCountry.population.toLocaleString()}</li>
          <li><b>Region:</b> ${selectedCountry.region}</li>
          <li><b>Sub-Region:</b> ${selectedCountry.subregion}</li>
          <li><b>Capital:</b> ${selectedCountry.capital}</li>
        </ul>
      </div>
        <ul>
          <li><b>Top Level Domain:</b> ${selectedCountry.topLevelDomain}</li>
          <li><b>Currencies:</b> ${selectedCountry.currencies[0].name}</li>
          <li><b>Languages:</b> ${selectedCountry.languages[0].name}</li>
        </ul>
        </div>
        <article class="details-border">
          <p>Border Countries:</p>
          ${
          selectedCountry.borders && selectedCountry.borders.length > 0
            ? selectedCountry.borders
                .map(code => `<span class="border-item">${code}</span>`)
                .join('')
            : 'None'
        }
      </article>
     </article>
    </div>
  `;

  container.innerHTML = html;

  document.querySelector('.details-btn').addEventListener('click', () => {
    container.style.display = 'none';
    document.querySelector('.countries__container').style.display = 'grid'; 
  document.querySelector('.search').style.display = 'flex';
  document.getElementById('filter-input').style.display = 'flex';
  
  });
}
