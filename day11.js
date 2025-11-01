async function fetchDataAndDisplay() {
    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=872');
        const data = await response.json();
        const results = data.results;

        let currentIndex = 0;
        const dataContainer = document.getElementById('data-container');

        // Create navigation buttons
        const navContainer = document.createElement('div');
        const backBtn = document.createElement('button');
        backBtn.textContent = 'Back';
        const nextBtn = document.createElement('button');
        nextBtn.textContent = 'Next';
        navContainer.appendChild(backBtn);
        navContainer.appendChild(nextBtn);
        dataContainer.appendChild(navContainer);

        const pokemonDisplay = document.createElement('div');
        dataContainer.appendChild(pokemonDisplay);

        async function showPokemon(index) {
            pokemonDisplay.innerHTML = '<p>Loading...</p>';
            const item = results[index];
            const pokemonResponse = await fetch(item.url);
            const pokemonData = await pokemonResponse.json();
            const imageUrl = pokemonData.sprites.front_default;
            const height = pokemonData.height;
            const weight = pokemonData.weight;
            const types = pokemonData.types.map(t => t.type.name).join(', ');

            pokemonDisplay.innerHTML = `
                <h2 style="cursor:pointer">${item.name}</h2>
                <div>
                    <img src="${imageUrl}" alt="${item.name}" />
                    <p>Height: ${height}</p>
                    <p>Weight: ${weight}</p>
                    <p>Types: ${types}</p>
                    <p>URL: <a href="${item.url}" target="_blank">${item.url}</a></p>
                </div>
            `;
        }

        function updateButtons() {
            backBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex === results.length - 1;
        }

        backBtn.addEventListener('click', async () => {
            if (currentIndex > 0) {
                currentIndex--;
                await showPokemon(currentIndex);
                updateButtons();
            }
        });

        nextBtn.addEventListener('click', async () => {
            if (currentIndex < results.length - 1) {
                currentIndex++;
                await showPokemon(currentIndex);
                updateButtons();
            }
        });

        // Initial display
        await showPokemon(currentIndex);
        updateButtons();

    } catch (error) {
        console.error('Error fetching or displaying data:', error);
        const dataContainer = document.getElementById('data-container');
        dataContainer.innerHTML = '<p>Failed to load data.</p>';
    }
}

fetchDataAndDisplay();
