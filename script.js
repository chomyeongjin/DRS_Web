document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked nav item
            item.classList.add('active');

            // Get target section id
            const targetId = item.getAttribute('data-target');

            // Hide all sections and remove animation class
            contentSections.forEach(section => {
                section.classList.remove('active');
                section.classList.remove('fade-in');
            });

            // Show target section and add animation
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                // Small delay to trigger animation restart
                setTimeout(() => {
                    targetSection.classList.add('fade-in');
                }, 10);
            }
        });
    });

    // --- Canvas Drawing Logic ---
    const canvas = document.getElementById('sketchPad');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        let hasDrawn = false;
        const placeholder = document.getElementById('canvasPlaceholder');

        // Set default styles
        ctx.strokeStyle = '#3b82f6'; // accent-blue
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const startDrawing = (e) => {
            isDrawing = true;
            hasDrawn = true;
            if (placeholder) placeholder.style.display = 'none';
            draw(e);
        };

        const stopDrawing = () => {
            isDrawing = false;
            ctx.beginPath();
        };

        const draw = (e) => {
            if (!isDrawing) return;
            const rect = canvas.getBoundingClientRect();
            // support both mouse and touch events
            const x = (e.clientX || e.touches?.[0].clientX) - rect.left;
            const y = (e.clientY || e.touches?.[0].clientY) - rect.top;

            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
        };

        // Mouse events
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);

        // Touch events
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault(); // Prevent scrolling while drawing
            startDrawing(e);
        });
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            draw(e);
        });
        canvas.addEventListener('touchend', stopDrawing);

        // Clear button
        const clearBtn = document.getElementById('clearSketchBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                hasDrawn = false;
                if (placeholder) placeholder.style.display = 'block';
            });
        }

        // Search button -> floating animation
        const searchBtn = document.getElementById('searchSketchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                if (!hasDrawn) {
                    const isEn = document.documentElement.lang === 'en';
                    return alert(isEn ? 'Please draw a chart flow on the canvas first!' : '먼저 캔버스에 차트 흐름을 그려주세요!');
                }

                // Create floating image
                const dataUrl = canvas.toDataURL('image/png');
                const img = document.createElement('img');
                img.src = dataUrl;
                img.className = 'floating-sketch';
                
                // Randomize starting position
                const randomX = Math.floor(Math.random() * 60) + 20; // 20% to 80%
                const randomY = Math.floor(Math.random() * 40) + 20; // 20% to 60%
                img.style.left = `${randomX}%`;
                img.style.top = `${randomY}%`;
                
                // Append to background
                const bg = document.querySelector('.background-effects');
                if (bg) {
                    bg.appendChild(img);
                    
                    // Remove after animation completes (5s)
                    setTimeout(() => {
                        if (img.parentNode) img.parentNode.removeChild(img);
                    }, 5000);
                }
            });
        }
    }
});
