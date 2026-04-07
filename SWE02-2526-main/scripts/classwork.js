const RAPIDAPI_KEY = 'YOUR_RAPIDAPI_KEY_HERE';
const RAPIDAPI_HOST = 'jokeapi-v2.p.rapidapi.com';

const fetchJokeBtn = document.getElementById('fetchJokeBtn');
const resultCard = document.getElementById('resultCard');
const jokeTypeEl = document.getElementById('jokeType');
const jokeTextEl = document.getElementById('jokeText');
const errorMessageEl = document.getElementById('errorMessage');

function showError(message) {
    errorMessageEl.textContent = message;
    errorMessageEl.classList.remove('d-none');
    resultCard.classList.add('d-none');
}

function showJoke(data) {
    errorMessageEl.classList.add('d-none');
    resultCard.classList.remove('d-none');

    const title = `Category: ${data.category} | Type: ${data.type}`;
    let jokeText = '';

    if (data.type === 'twopart') {
        jokeText = `${data.setup}\n\n${data.delivery}`;
    } else {
        jokeText = data.joke;
    }

    jokeTypeEl.textContent = title;
    jokeTextEl.textContent = jokeText;
}

async function fetchRandomJoke() {
    if (!RAPIDAPI_KEY || RAPIDAPI_KEY === 'YOUR_RAPIDAPI_KEY_HERE') {
        showError('Please replace YOUR_RAPIDAPI_KEY_HERE with your RapidAPI key in scripts/classwork.js.');
        return;
    }

    try {
        const response = await fetch(`https://${RAPIDAPI_HOST}/joke/Any?format=json`, {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': RAPIDAPI_KEY,
                'X-RapidAPI-Host': RAPIDAPI_HOST,
            },
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.message || 'Unexpected API response');
        }

        showJoke(data);
    } catch (error) {
        showError(`Unable to retrieve a joke. ${error.message}`);
    }
}

fetchJokeBtn.addEventListener('click', fetchRandomJoke);
