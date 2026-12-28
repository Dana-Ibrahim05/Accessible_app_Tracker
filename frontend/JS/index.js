
const countries = ['USA', 'Egypt', 'United Kingdom', 'Canada', 'India'];
const country_selector = document.getElementById('country_selector');
countries.forEach(country => {
    const option = document.createElement('option');
    option.value = country;
    option.textContent = country;
    country_selector.appendChild(option);
})

