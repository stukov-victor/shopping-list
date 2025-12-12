const addProductModalEl = document.getElementById('addProductModal');
const addProductModal = new bootstrap.Modal('#addProductModal', {
  keyboard: false
})

const addProductButton = document.getElementById('addProductButton');
const editProductsListButton = document.getElementById('editProductsListButton');
const hideEditColumn = document.getElementById('hideEditColumn');
const clearProductsListButton = document.getElementById('clearProductsListButton');
const deleteProductsButton = document.getElementById('deleteProductsButton');
const addProductModalTextArea = document.getElementById('addProductModalTextArea');


/**
 * Хелпер создает объект Node по строке html
 * @param {*} htmlString 
 * @returns 
 */
function createNodeFromHTML(htmlString) {
    const template = document.createElement('template');
    template.innerHTML = htmlString;

    // Возвращает DocumentFragment, который можно напрямую добавить
    // на страницу, или получить первый дочерний элемент.
    return template.content.firstChild;
}

/**
 * Хелпер по фактическому набору товаров в DOM возвращает массив с их названиями
 */
function getProductsArrayFromDom() {
    let products = [];
    let productsContainers = document.querySelectorAll('#productsList .product');

    productsContainers.forEach(productContainer => {
        let bought = productContainer.classList.contains('bought');

        products.push([productContainer.childNodes[1].textContent, bought]);
    })

    return products;
}

// Чтение из localStorage
let products = JSON.parse(localStorage.getItem('products'));

if (products === null) {
    products = [];
}

//вывод товаров
let productsList = document.getElementById('productsList');

// products -> DOM
for (let index in products) {
    let bought = products[index][1] ? ' bought' : '';
    let boughtNode = !products[index][1] ? '<div class="purchase"><a href="#">Куплено</a></div>' : '';

    let productNode = createNodeFromHTML (
        '<div class="product' + bought + '">' +
            '<div class="index">' + (parseInt(index) + 1)  + '</div>' +
            '<div class="name">' + products[index][0] + '</div>' +
            boughtNode +
            '<div class="select hidden"><input type="checkbox" name="" id=""></div>' +
        '</div>'
    )

    let productNodePurchase = productNode.querySelectorAll('.purchase');

    if (productNodePurchase.length > 0) {
        productNodePurchase[0].addEventListener('click', function() {
            products[index][1] = true;

            // Сохранение в localStorage
            localStorage.setItem('products', JSON.stringify(products));
            window.location.reload();
        });
    }
   
    productsList.appendChild(productNode);
}

/**
 * Событие открытия окна
 */
addProductModalEl.addEventListener('shown.bs.modal', event => {
    let ta = document.getElementById("addProductModalTextArea");
    ta.focus();
})

/**
 * Событие закрытия окна добавления товара
 */
addProductModalEl.addEventListener('hidden.bs.modal', event => {
    let ta = document.getElementById("addProductModalTextArea");
    ta.classList.remove('border-danger');

    let errorField = document.querySelector('#addProductModal .error');
    errorField.innerHTML = '';
})

/**
 * Событие добавление товара
 */
addProductButton.addEventListener('click', event => {
    let ta = document.getElementById("addProductModalTextArea");

    if  (ta.value.length > 0) {
        products.push([ta.value, false]);
    
        // Сохранение в localStorage
        localStorage.setItem('products', JSON.stringify(products));
        window.location.reload();
    } else {
        let errorField = document.querySelector('#addProductModal .error');
        errorField.innerHTML = 'Данное поле не может быть пустым!';
        ta.classList.add('border-danger');
    }
  
});

/**
 * Событие редактирование списка товаров
 */
editProductsListButton.addEventListener('click', event => {
    event.preventDefault();
    let selectElems = document.querySelectorAll('.select');

    for (let i = 0; i < selectElems.length; i++) {
         selectElems[i].classList.remove('hidden');
    }

    hideEditColumn.classList.remove('hidden');
});

/**
 * Событие скрыть колонку редактирования списка товаров
 */
hideEditColumn.addEventListener('click', event => {
    let selectElems = document.querySelectorAll('.select');

    for (let i = 0; i < selectElems.length; i++) {
        selectElems[i].classList.add('hidden');
    }

    this.classList.add('hidden');
});

/**
 * Событие нажатия клавиши Enter в поле ввода окна
 */
addProductModalTextArea.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addProductButton.click();
    }
})

/**
 * Событие очистить список товаров полностью
 */
clearProductsListButton.addEventListener('click', event => {
    localStorage.removeItem('products');
    window.location.reload();
});

/**
 * Событие удаление товаров
 */
deleteProductsButton.addEventListener('click', event => {
    let productsNodeSelected = productsList.querySelectorAll('.select>input:checked');
    let numberProductsToDelete = productsNodeSelected.length;

    if (numberProductsToDelete > 0) {
        productsNodeSelected.forEach(productNodeSelected => {
            let product = productNodeSelected.closest('.product');
            product.remove();
        })
        
        // Вызов события hideEditColumn.onclick 
        let hideEditColumn = document.getElementById('hideEditColumn');
        hideEditColumn.click();
           
        //изменение массива products по текущему состоянию DOM
        products = getProductsArrayFromDom();

        // Сохранение в localStorage
        localStorage.setItem('products', JSON.stringify(products));
        window.location.reload();
    
    } else {
        alert('Не выбрано ни одного товара для удаления!');
    }
});
