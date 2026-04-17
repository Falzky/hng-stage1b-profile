
document.addEventListener('DOMContentLoaded', () => {

    // 2. THE CACHE (Find the book once and put it on your desk)
    // We search the DOM once. Now 'timeElement' is a direct reference.
    const timeElement = document.querySelector('[data-testid="test-user-time"]');


    function updateTime() {
        if (timeElement) {
            // Performance: We aren't searching the DOM here. 
            // We are just updating the reference we already have.
            timeElement.textContent = Date.now();
        }
    }

    updateTime();

    setInterval(updateTime, 10);
});