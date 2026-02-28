

    const popularItems = document.getElementById('popularItems');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    const scrollAmount = 280; 

    prevBtn.addEventListener('click', () => {
      popularItems.scrollBy({left: -scrollAmount, behavior: 'smooth'});
    });

    nextBtn.addEventListener('click', () => {
      popularItems.scrollBy({left: scrollAmount, behavior: 'smooth'});
    });

    prevBtn.tabIndex = 0;
    nextBtn.tabIndex = 0;
 