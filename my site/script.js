document.getElementById("reserveForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Your reservation has been submitted!");
}); 
function filterMenu(category) {
    let items = document.querySelectorAll('.menu-item');

    items.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
        } else {
            if (item.classList.contains(category)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        }
    });
}
