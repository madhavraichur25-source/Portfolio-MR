// Get all section elements and navigation links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

// Function to handle scroll and update navigation
const updateNavOnScroll = () => {
    // Determine the current scroll position
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // Check if the current scroll position is within the bounds of a section
        // We subtract 150px to activate the link slightly before the section hits the top
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    // Remove 'active' class from all links and add it to the current section's link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
};

// Add the scroll event listener
window.addEventListener('scroll', updateNavOnScroll);

// Initial check when the page loads
updateNavOnScroll();