// Configuration for handling paths in different environments.
//
// GIPHY search never calls api.giphy.com from the browser and never sends
// an API key. Production Caddy on idgif.com adds the key. See README.md.
//
//   GET /api/giphy/search?q=<query>&limit=50
//
// GitHub Pages cannot host that proxy, so a github.io host calls the same
// path on https://idgif.com. That response has to allow the Pages origin
// to read it (CORS). Localhost uses the relative path and has no key: run
// a proxy with the same contract, or temporarily point getGiphySearchUrl
// at https://api.giphy.com/v1/gifs/search and append your own key in that
// uncommitted edit. Do not commit a key.
const config = {
    // Bump this when shipping JS/CSS so browsers skip a stale cached copy.
    // The same token is on the script and stylesheet tags that load this file.
    assetVersion: '20261201',

    withAssetVersion: function(url) {
        const separator = url.indexOf('?') === -1 ? '?' : '&';
        return url + separator + 'v=' + this.assetVersion;
    },

    // Check if we're in production (idgif.com or GitHub Pages)
    isProduction: window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1',
    
    // Get the base URL for the current environment
    getBaseUrl: function() {
        if (this.isProduction) {
            // If on GitHub Pages
            if (window.location.hostname.includes('github.io')) {
                return '/IDGIF';
            }
            // If on idgif.com
            return '';
        }
        // Local development
        return '';
    },

    // Get the search page URL
    getSearchPageUrl: function(query = '') {
        // Use direct file path for all environments
        // (GitHub Pages and Caddy don't support .htaccess rewrites)
        const base = '/pages/search-page.html';
        return `${this.getBaseUrl()}${base}${query ? '?q=' + encodeURIComponent(query) : ''}`;
    },

    // URL the browser fetches for a GIPHY search. Query params are only
    // `q` and `limit`. The server adds api_key. Response is GIPHY's
    // normal search JSON (data[].images.fixed_width, data[].title).
    getGiphySearchUrl: function(query, limit = 50) {
        const params = new URLSearchParams();
        params.set('q', query);
        params.set('limit', String(limit));
        const path = `/api/giphy/search?${params.toString()}`;

        if (window.location.hostname.includes('github.io')) {
            return `https://idgif.com${path}`;
        }

        return path;
    }
};
