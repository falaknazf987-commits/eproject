// gifts.js - Filter functionality for Gift Boxes

document.addEventListener('DOMContentLoaded', function() {
    // Get all filter buttons and gift boxes
    const filterButtons = document.querySelectorAll('.filter-btn');
    const giftBoxes = document.querySelectorAll('.gift-box-item');
    
    // Add click event to each filter button
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get filter value
            const filterValue = button.getAttribute('data-filter');
            
            // Filter gift boxes
            giftBoxes.forEach(box => {
                const boxCategories = box.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    box.style.display = 'block';
                } else if (boxCategories.includes(filterValue)) {
                    box.style.display = 'block';
                } else {
                    box.style.display = 'none';
                }
                
                // Add animation
                box.style.animation = 'none';
                box.offsetHeight; // Trigger reflow
                box.style.animation = 'fadeIn 0.5s ease-out';
            });
        });
    });
    
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartButtons.forEach )(button => {
        button
    }