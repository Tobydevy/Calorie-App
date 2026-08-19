document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-item-form');
    const nameInput = document.getElementById('item-name');
    const caloriesInput = document.getElementById('item-calories');
    const itemsList = document.getElementById('items-list');
    const totalCaloriesEl = document.getElementById('total-calories');

    let items = JSON.parse(localStorage.getItem('calorieItems')) || [];

    function updateStorage() {
        localStorage.setItem('calorieItems', JSON.stringify(items));
    }

    function calculateTotal() {
        const total = items.reduce((acc, item) => acc + item.calories, 0);
        totalCaloriesEl.textContent = total;
    }

    function renderItems() {
        itemsList.innerHTML = '';
        items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'item';
            
            const infoDiv = document.createElement('div');
            infoDiv.className = 'item-info';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'item-name';
            nameSpan.textContent = item.name;
            
            const caloriesSpan = document.createElement('span');
            caloriesSpan.className = 'item-calories';
            caloriesSpan.textContent = `${item.calories} kcal`;
            
            infoDiv.appendChild(nameSpan);
            infoDiv.appendChild(caloriesSpan);
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn-delete';
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', () => {
                deleteItem(index);
            });
            
            li.appendChild(infoDiv);
            li.appendChild(deleteBtn);
            
            itemsList.appendChild(li);
        });
        calculateTotal();
    }

    function deleteItem(index) {
        items.splice(index, 1);
        updateStorage();
        renderItems();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = nameInput.value.trim();
        const calories = parseInt(caloriesInput.value, 10);
        
        if (name && !isNaN(calories)) {
            items.push({ name, calories });
            updateStorage();
            renderItems();
            
            nameInput.value = '';
            caloriesInput.value = '';
            nameInput.focus();
        }
    });

    // Initial render
    renderItems();
});
