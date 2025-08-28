const clientId = "6564ad85c238447ab33a8cf731d5fd53";
const clientSecret = "574db15e34854527aea61ddd1e6be073";

// Get Spotify access token
async function getAccessToken() {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + btoa(clientId + ":" + clientSecret),
    },
    body: "grant_type=client_credentials",
  });
  const data = await response.json();
  return data.access_token;
}

// Search for a song
async function searchSong() {
  const query = document.getElementById("searchInput").value;
  if (!query) return;

  const accessToken = await getAccessToken();
  const response = await fetch(
    `https://api.spotify.com/v1/search?q=${query}&type=track&limit=5`,
    {
      headers: { Authorization: "Bearer " + accessToken },
    }
  );

  const data = await response.json();
  displayResults(data.tracks.items);
}

// Display song results
function displayResults(songs) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  songs.forEach((song) => {
    const songElement = document.createElement("div");
    songElement.classList.add("song");
    songElement.innerHTML = `
            <img src="${song.album.images[0].url}" alt="Album Cover">
            <div>
                <p><strong>${song.name}</strong> by ${song.artists[0].name}</p>
                <a href="${song.external_urls.spotify}" target="_blank">Listen on Spotify</a>
            </div>
        `;
    resultsDiv.appendChild(songElement);
  });
}
