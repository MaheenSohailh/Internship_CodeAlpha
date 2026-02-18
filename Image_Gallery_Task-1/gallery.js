const gallery = document.getElementById('gallery');
const pop = document.getElementById('pop');
const popImg = document.getElementById('pop-img');

let currentIndex = 0;
let images = [];

const categories = {
    nature: 20,
    animal: 10,
    car: 20,
    furniture: 10
};

//// images ///
for (let category in categories) {
    for (let i = 1; i <= categories[category]; i++) {
        const img = document.createElement('img');
        img.src = `./images/${category}-img/${category}${i}.webp`;
        img.className = category;
        img.alt = category;
        img.addEventListener('click', () => {
            currentIndex = images.indexOf(img);
            openLightbox();
        });
        gallery.appendChild(img);
        images.push(img);
    }
}

///// pop ////
function openLightbox() { 
    pop.style.display = 'flex'; 
    showImage();
}
function showImage() { 
    popImg.src = images[currentIndex].src; 
}
function nextImage() { 
    currentIndex = (currentIndex + 1) % images.length; 
    showImage(); 
}
function prevImage() { 
    currentIndex = (currentIndex - 1 + images.length) % images.length; 
    showImage(); 
}
function closeLightbox() { pop.style.display = 'none'; }

///// Filter images ////
function filterImages(category) {
    images.forEach(img => {
        img.style.display = (category === 'all' || img.classList.contains(category)) ? 'block' : 'none';
    });
}