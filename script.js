
      document.addEventListener("DOMContentLoaded", function () {
        // Get all click items, text items, icon items, and line items
        const clickItems = document.querySelectorAll(".click-item");
        const textItems = document.querySelectorAll(".text-item");
        const iconItems = document.querySelectorAll(".icons-item");
        const lineItems = document.querySelectorAll(".line");

        // Define which lines to show for each click-item index
        const lineMapping = {
          0: ["line-2", "line-3"], // --a:0 shows line-2 and line-3
          1: ["line-3", "line-4"], // --a:1 shows line-3 and line-4
          2: ["line-4", "line-5"], // --a:2 shows line-4 and line-5
          3: ["line-5", "line-6"], // --a:3 shows line-5 and line-6
          4: ["line-6", "line-1"], // --a:4 shows line-6 and line-1
          5: ["line-1", "line-2"], // --a:5 shows line-1 and line-2
        };

        // Initially hide all text, icon items, and lines
        function hideAllContent() {
          textItems.forEach((item) => {
            item.style.display = "none";
            item.style.opacity = "0";
          });
          iconItems.forEach((item) => {
            item.style.display = "none";
            item.style.opacity = "0";
          });
          lineItems.forEach((line) => {
            line.style.display = "none";
            line.style.opacity = "0";
          });
        }

        // Show specific lines based on the mapping
        function showLines(index) {
          // Hide all lines first
          lineItems.forEach((line) => {
            line.style.display = "none";
            line.style.opacity = "0";
          });

          // Show the specific lines for this index
          const linesToShow = lineMapping[index];
          if (linesToShow) {
            linesToShow.forEach((lineClass) => {
              const lineElement = document.querySelector(`.${lineClass}`);
              if (lineElement) {
                lineElement.style.display = "block";
                // Use setTimeout for smooth animation
                lineElement.style.opacity="0"
                setTimeout(() => {
                  lineElement.style.opacity = "1";
                  lineElement.style.transition = "opacity 0.4s ease-in-out";
                }, 10);
              }
            });
          }
        }

        // Show specific content with animation
        function showContent(index) {
          // Hide all content first
          hideAllContent();

          // Show corresponding text item if it exists
          if (textItems[index]) {
            textItems[index].style.display = "block";
            // Use setTimeout for smooth animation
            setTimeout(() => {
              textItems[index].style.opacity = "1";
              textItems[index].style.transition = "opacity 0.3s ease-in-out";
            }, 10);
          }

          // Show corresponding icon item if it exists
          if (iconItems[index]) {
            iconItems[index].style.display = "flex";
            // Use setTimeout for smooth animation
            setTimeout(() => {
              iconItems[index].style.opacity = "1";
              iconItems[index].style.transition = "opacity 0.3s ease-in-out";
            }, 10);
          }

          // Show corresponding lines
          showLines(index);
        }

        // Add active state styling
        function setActiveItem(activeIndex) {
          clickItems.forEach((item, index) => {
            if (index === activeIndex) {
              item.classList.add("active");
            } else {
              item.classList.remove("active");
              
            }
          });
        }

        // Initialize - hide all content initially
        hideAllContent();

        // Add click event listeners to each click item
        clickItems.forEach((clickItem, index) => {
          // Add smooth transition for hover effects
          clickItem.style.transition = "transform 0.3s ease-in-out";

          // Click event
          clickItem.addEventListener("click", function () {
            showContent(index);
            setActiveItem(index);
          });

          // Optional: Add hover effect (uncomment if you want hover functionality)
        //   clickItem.addEventListener("mouseenter", function () {
        //     if (!this.classList.contains("active")) {
        //       this.style.transform = `translate(-50%, -50%) rotate(calc(360deg / 6 * var(--a))) translate(170px) scale(1.02)`;
        //     }
        //   });

        //   clickItem.addEventListener("mouseleave", function () {
        //     if (!this.classList.contains("active")) {
        //       this.style.transform = `translate(-50%, -50%) rotate(calc(360deg / 6 * var(--a))) translate(170px) scale(1)`;
        //     }
        //   });
        });

        // Set first item as active by default
        showContent(0);
        setActiveItem(0);
      });
    