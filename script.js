const displayCount = document.getElementById('displayCount')

const btn = document.getElementById('clicker');
let count = 0;
displayCount.innerText = count;
btn.addEventListener('click', function() {
    count++;
    displayCount.innerText = count;
});