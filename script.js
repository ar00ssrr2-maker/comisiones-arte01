const form = document.getElementById('commissionForm');
const artTypeSelect = document.getElementById('artType');
const totalPriceSpan = document.getElementById('totalPrice');
const ordersContainer = document.getElementById('ordersContainer');

artTypeSelect.addEventListener('change', () => {
    totalPriceSpan.textContent = `$${artTypeSelect.value}`;
});


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const newOrder = {
        name: document.getElementById('clientName').value,
        type: artTypeSelect.options[artTypeSelect.selectedIndex].text,
        desc: document.getElementById('description').value,
        price: artTypeSelect.value,
        date: new Date().toLocaleDateString()
    };

    renderOrder(newOrder);
    form.reset();
    totalPriceSpan.textContent = "$50";
    alert("¡Pedido enviado con éxito!");
});
