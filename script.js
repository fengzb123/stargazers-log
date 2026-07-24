const listElement = document.getElementById('repo-list');

async function loadStarredRepos() {
  try {
    const response = await fetch('events.json');
    if (!response.ok) {
      throw new Error(`Failed to load events: ${response.status}`);
    }

    const events = await response.json();

    listElement.innerHTML = events
      .map(
        (event) => `
          <li>
            <h2>${event.repo}</h2>
            <p>${event.description}</p>
            <p class="meta">Starred by ${event.user} on ${new Date(event.starredAt).toLocaleString()}</p>
          </li>
        `
      )
      .join('');
  } catch (error) {
    listElement.innerHTML = `<li>Error loading starred repositories: ${error.message}</li>`;
  }
}

loadStarredRepos();
