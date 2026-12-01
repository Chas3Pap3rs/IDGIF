// Load HTML components
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
        
        // Setup navbar toggle icon change after component is loaded
        setupNavbarToggle();

        // If this is the navbar, initialize search functionality
        if (componentPath.includes('navbar.html')) {
            // Fix paths for GitHub Pages
            const baseUrl = config.getBaseUrl();
            const navbarBrand = document.querySelector('.navbar-brand');
            const logoImg = document.querySelector('.navbar-brand img');
            if (navbarBrand) {
                navbarBrand.href = baseUrl ? `${baseUrl}/` : '/';
            }
            if (logoImg) {
                logoImg.src = `${baseUrl}/images/still-and-spin-idgif-logo.jpg`;
            }
            
            const searchForm = document.getElementById('search-form');
            const searchInput = document.getElementById('search-input');
            const randomButton = document.getElementById('random');
            
            if (searchInput) {
                searchInput.placeholder = 'Search GIPHY...';
                const initialQuery = new URLSearchParams(window.location.search).get('q');
                if (initialQuery) {
                    searchInput.value = initialQuery;
                }
            }

            // Event listener for search form submission
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const q = searchInput.value;

                if (q.trim() === '') {
                    alert('Please enter what you want to search');
                    return;
                }

                // Check if we're already on the search page
                if (window.location.pathname.includes('search-page.html') || window.location.pathname.endsWith('/search')) {
                    // Update URL with new search term
                    const newUrl = new URL(window.location.href);
                    newUrl.searchParams.set('q', q);
                    window.history.pushState({}, '', newUrl);
                    
                    // Perform the search directly
                    search(q, 'results');
                } else {
                    // If not on search page, redirect to it
                    window.location.href = config.getSearchPageUrl(q);
                }
            });

            function searchRandomWord() {
                const currentQuery = new URLSearchParams(window.location.search).get('q') || '';
                const word = pickRandomWord(currentQuery);
                const onSearchPage = window.location.pathname.includes('search-page.html')
                    || window.location.pathname.endsWith('/search');

                if (onSearchPage) {
                    const newUrl = new URL(window.location.href);
                    newUrl.searchParams.set('q', word);
                    window.history.pushState({}, '', newUrl);
                    if (searchInput) {
                        searchInput.value = word;
                    }
                    search(word, 'results');
                    return;
                }

                window.location.href = config.getSearchPageUrl(word);
            }

            randomButton.addEventListener('click', function(e) {
                e.preventDefault();
                searchRandomWord();
            });
        }
    } catch (error) {
        console.error('Error loading component:', error);
    }
}

function setupNavbarToggle() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const toggleIcon = document.querySelector('.navbar-toggler i');
    
    navbarCollapse.addEventListener('show.bs.collapse', function () {
        setTimeout(() => {
            toggleIcon.className = 'fa-solid fa-caret-up';
        }, 300);
    });
    
    navbarCollapse.addEventListener('hide.bs.collapse', function () {
        toggleIcon.className = 'fa-solid fa-caret-down';
    });
}
