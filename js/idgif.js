// Get search query from URL parameters
const urlParams = new URLSearchParams(window.location.search);
const searchQuery = urlParams.get('q');

// Function to perform initial search if a query is present in the URL
function initSearch() {
  if (searchQuery) {
    search(searchQuery, 'results');
  }
}

// Initialize homepage search functionality
function initializeHomeSearch() {
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  const randomButton = document.getElementById('random');

  if (searchInput) {
    searchInput.placeholder = 'Search GIPHY...';
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const q = searchInput.value;

      if (q.trim() === '') {
        alert('Please enter what you want to search');
        return;
      }

      window.location.href = config.getSearchPageUrl(q);
    });
  }

  if (randomButton) {
    randomButton.addEventListener('click', function(e) {
      e.preventDefault();
      window.location.href = config.getSearchPageUrl(pickRandomWord());
    });
  }
}

// Call initialization on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeHomeSearch();
});

// Function to copy the image URL to the clipboard upon click
function copyImageURL(imageElement) {
  const imageURL = imageElement.src;
  navigator.clipboard.writeText(imageURL)
    .then(() => {
      alert('Image URL copied to clipboard!');
    })
    .catch(err => {
      console.error('Failed to copy image URL: ', err);
      console.warn('Image copying might not be supported in this browser.');
    });

  // Delay hiding the message container to ensure visibility
  setTimeout(() => {
    messageContainer.style.display = 'none';
  }, 1000);
}

// Map a GIPHY search JSON body onto the fields the results grid uses.
// The proxy returns GIPHY's normal /v1/gifs/search body unchanged.
function parseResponse(json) {
  return json.data.map(obj => ({
    url: obj.images.fixed_width.url,
    width: obj.images.fixed_width.width,
    height: obj.images.fixed_width.height,
    title: obj.title
  }));
}

// Search GIPHY through the host-specific proxy URL. No API key is sent.
function search(q, target = 'results') {
  const resultsElem = document.getElementById(target);
  if (!resultsElem) {
    return;
  }

  resultsElem.className = 'results giphy-results';

  const path = config.getGiphySearchUrl(q);

  fetch(path)
    .then(res => {
      if (!res.ok) {
        throw new Error('Search failed with status ' + res.status);
      }
      return res.json();
    })
    .then(json => {
      const gifs = parseResponse(json);
      let resultsHTML = '';

      gifs.forEach(gif => {
        resultsHTML += `<img
              class="item"
              src="${gif.url}"
              width="${gif.width}"
              height="${gif.height}"
              alt="${gif.title}">`;
      });

      resultsElem.innerHTML = resultsHTML;

      // Add click events to images for copying URLs
      const imageElements = resultsElem.getElementsByTagName('img');
      for (let i = 0; i < imageElements.length; i++) {
        imageElements[i].addEventListener('click', function() {
          copyImageURL(this);
        });
      }
    })
    .catch(err => {
      console.error('Search error:', err.message);
      // The search page lays .container out in columns, which would slice
      // a normal paragraph. Span the message across the row instead.
      resultsElem.classList.add('search-unavailable');
      resultsElem.innerHTML = '<p class="search-status">GIF search is unavailable right now. Please try again in a moment.</p>';
    });
}
