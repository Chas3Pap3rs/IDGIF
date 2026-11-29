# IDGIF

By: Chase Poulton

Overview of Project:
    This is a simple webpage with a search form utilizing the GIPHY API. Essentially, a GIF search engine. Simple and concise design, a satisfying minimalist approach. There is a random button that shows the results of searching: Random. When a search is initiated from the home page the search-page opens with the search results showing, there is a drop down list from this page that gives the user a few resources for GIF's (including how to make them!).

Details on how to use it or what functionaliy is offered:
    Simply search for what type of GIFs you want, or click rabdom if you can't think of anything. Display adjusts the amount of columns of images to ensure you do not overlook any of the search results. You can click on any image from your search results and it will copy the URL of the image.

Technology Used:
    .html, .css, .js, images, Bootstrap, Google Fonts(Madimi One),

GIPHY search proxy:
    The pages do not call GIPHY from the browser and do not contain an API key. `js/config.js` (`getGiphySearchUrl`) builds the request.

    On https://idgif.com and on localhost:

        GET /api/giphy/search?q=<query>&limit=50

    GitHub Pages (https://chas3pap3rs.github.io/IDGIF/) cannot host the proxy, so that copy calls the production route instead:

        GET https://idgif.com/api/giphy/search?q=<query>&limit=50

    Query parameters from the browser are only `q` (the search text) and `limit` (always `50`). Caddy on the VPS must forward that to `https://api.giphy.com/v1/gifs/search`, strip any client-supplied `api_key`, and append the real key itself. The JSON body must be GIPHY's normal search response, unchanged. The page reads `data[].title` and `data[].images.fixed_width` (`url`, `width`, `height`).

    Pages is a different origin, so that route also has to send `Access-Control-Allow-Origin: https://chas3pap3rs.github.io` (and `Vary: Origin`) or the GitHub Pages copy cannot read the response. Same-origin searches on idgif.com do not need CORS.

    Example Caddy site block (the key lives only here, or in the environment Caddy reads — never in this repo). `route` keeps the query edit ahead of the rewrite. `header_up Host` matters on Caddy before 2.11; 2.11 and newer set it automatically when proxying to HTTPS.

        handle /api/giphy/search {
            @from_pages header Origin https://chas3pap3rs.github.io
            route {
                uri query -api_key
                rewrite * /v1/gifs/search?{http.request.uri.query}&api_key=YOUR_GIPHY_API_KEY
                header @from_pages Access-Control-Allow-Origin "https://chas3pap3rs.github.io"
                header @from_pages Vary Origin
                reverse_proxy https://api.giphy.com {
                    header_up Host {upstream_hostport}
                }
            }
        }

    Replace `YOUR_GIPHY_API_KEY` with the real key on the server. Do not commit that file if it contains the key. Merging this client to `main` deploys it; leave the PR unmerged until this route answers with GIPHY JSON.

    The Tenor API shut down on June 30, 2026, so search no longer offers a Tenor switch. tenor.com stays in the Resources menu because the website itself is still up.

    Nothing in this repo supplies a key for local search. To try searches on localhost, run a proxy on `/api/giphy/search` with the contract above, or temporarily point `getGiphySearchUrl` at `https://api.giphy.com/v1/gifs/search` and append your own key in that uncommitted edit. 

Ideas for future improvements:
    1. Make clicking the image/gif copy the image/gif and ensure someone can paste it with the gif working as expected.
    2. Add a search for Stickers via Giphy
    3. Make the "Random" selection/button start utilizing another API that generates random words (Like the one by API Ninjas, herokuapp, etc) so that the 2nd time and on that a user clicks "Random" new results are shown.


1) Create at least 3 user stories:
	1. User wants to search for gifs, enters desired input and gets back relative gif’s
	2. User wants to see a random search for gifs so hits “random” button”
	3. User doesn't find what they want in a search and checks resources and gets links to other good gif searches
2) Create wireframes for desktop and mobile views: Attached/included in files, IDGIF WIREFRAME.pdf
