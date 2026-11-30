document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll("img");
    
    images.forEach(img => {
        img.addEventListener("click", () => {
            if (img.style.transform === "scale(1.5)") {
                img.style.transform = "scale(1)";
            } else {
                img.style.transform = "scale(1.5)";
            }
            img.style.transition = "transform 0.3s ease"; 
            img.style.cursor = "pointer"; 
        });
    });
});