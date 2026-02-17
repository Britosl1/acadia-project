const grid = document.getElementById('productGrid');
const searchBar = document.getElementById('searchBar');

const createCard = (p) => `
    <article class="product-card">
        <img src="${p.image}" alt="${p.title}">
        <h3 class="title">${p.title}</h3>
        <p>${p.description}</p>
        <p><strong>${p.price}</strong></p>
        <button class="add-btn">Add to Cart</button>
    </article>
`;

grid.innerHTML = products.map(p => createCard(p)).join('');

grid.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-btn')) {
        const btn = e.target;
        btn.classList.toggle('added');
        btn.textContent = btn.classList.contains('added') ? "Added" : "Add to Cart";
        btn.closest('.product-card').classList.toggle('selected');
    }
});

searchBar.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.product-card').forEach(card => {
        const title = card.querySelector('.title').textContent.toLowerCase();
        card.classList.toggle('hidden', !title.includes(term));
    });
});

document.getElementById('addSample').addEventListener('click', () => {
    const newId = Math.floor(Math.random() * 100);
    const newP = { title: `New Item ${newId}`, description: "Dynamic item.", price: "$10.00", image: `https://picsum.photos/id/${newId}/400/300` };
    grid.insertAdjacentHTML('beforeend', createCard(newP));
});