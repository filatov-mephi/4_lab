let list = document.getElementById('list');
for (let i = 1; i <= 100; i++) {
    let li = document.createElement('li');
    li.innerText = i;
    li.className = 'num-' + i;
    list.appendChild(li);
}