
const modal = document.getElementById("modal");
const openButton = document.querySelectorAll(".openModalButton");

function openModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

openButton.forEach(element => {
    element.addEventListener('click', function (e) {
        openModal();
    })
});

window.addEventListener("click", function (e) {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
})



