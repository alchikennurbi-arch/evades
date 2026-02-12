const countriesGrid = document.getElementById('countries-grid');
const searchInput = document.getElementById('search');
const regionFilter = document.getElementById('region-filter');
const themeToggle = document.getElementById('theme-toggle');

let allCountries = [];

async function fetchCountries() {
     {
        const response = await fetch('./data.json'); 
        allCountries = await response.json(); 
        displayCountries(allCountries);
    }
}
function displayCountries(countries) {
    countriesGrid.innerHTML = '';
    countries.forEach(country => {
        const countryCard = document.createElement('div');
        countryCard.classList.add('card');
       
        countryCard.innerHTML = `
            <img src="${country.flags.svg || country.flag}" alt="${country.name}">
            <div class="card-info">
                <h3>${country.name}</h3>
                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <p><strong>Capital:</strong> ${country.capital ? country.capital : 'N/A'}</p>
            </div>
        `;
        countriesGrid.appendChild(countryCard);
    });
}

searchInput.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase();
    const filtered = allCountries.filter(country => 
        country.name.toLowerCase().includes(value)
    );
    displayCountries(filtered);
});

regionFilter.addEventListener('change', (e) => {
    const region = e.target.value;
    let filtered;

    if (region === "") {
        filtered = allCountries; 
    } else {   
        filtered = allCountries.filter(country => country.region === region);
    }
    displayCountries(filtered); 
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

fetchCountries();