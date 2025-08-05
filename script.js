document.addEventListener('DOMContentLoaded', function() {
    // Get all click items, text items, and icon items
    const clickItems = document.querySelectorAll('.click-item');
    const textItems = document.querySelectorAll('.text-item');
    const iconItems = document.querySelectorAll('.icons-item');
    
    // Initially hide all text and icon items
    function hideAllContent() {
        textItems.forEach(item => {
            item.style.display = 'none';
            item.style.opacity = '0';
        });
        iconItems.forEach(item => {
            item.style.display = 'none';
            item.style.opacity = '0';
        });
    }
    
    // Show specific content with animation
    function showContent(index) {
        // Hide all content first
        hideAllContent();
        
        // Show corresponding text item if it exists
        if (textItems[index]) {
            textItems[index].style.display = 'block';
            // Use setTimeout for smooth animation
            setTimeout(() => {
                textItems[index].style.opacity = '1';
                textItems[index].style.transition = 'opacity 0.3s ease-in-out';
            }, 10);
        }
        
        // Show corresponding icon item if it exists
        if (iconItems[index]) {
            iconItems[index].style.display = 'flex';
            // Use setTimeout for smooth animation
            setTimeout(() => {
                iconItems[index].style.opacity = '1';
                iconItems[index].style.transition = 'opacity 0.3s ease-in-out';
            }, 10);
        }
    }
    
    // Add active state styling
    function setActiveItem(activeIndex) {
        clickItems.forEach((item, index) => {
            if (index === activeIndex) {
                item.classList.add('active');
                item.style.transform = `translate(-50%, -50%) rotate(calc(360deg / 6 * var(--a))) translate(170px) scale(1.1)`;
            } else {
                item.classList.remove('active');
                item.style.transform = `translate(-50%, -50%) rotate(calc(360deg / 6 * var(--a))) translate(170px) scale(1)`;
            }
        });
    }
    
    // Initialize - hide all content initially
    hideAllContent();
    
    // Add click event listeners to each click item
    clickItems.forEach((clickItem, index) => {
        // Add smooth transition for hover effects
        clickItem.style.transition = 'transform 0.3s ease-in-out';
        
        // Click event
        clickItem.addEventListener('click', function() {
            showContent(index);
            setActiveItem(index);
        });
        
        // Optional: Add hover effect (uncomment if you want hover functionality)
        /*
        clickItem.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = `translate(-50%, -50%) rotate(calc(360deg / 6 * var(--a))) translate(170px) scale(1.05)`;
            }
        });
        
        clickItem.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = `translate(-50%, -50%) rotate(calc(360deg / 6 * var(--a))) translate(170px) scale(1)`;
            }
        });
        */
    });
    
    // Optional: Set first item as active by default
    // Uncomment the next two lines if you want the first item to be active on page load
    // showContent(0);
    // setActiveItem(0);
});