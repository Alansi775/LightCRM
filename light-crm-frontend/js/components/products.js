// Products component: data, rendering, drag & drop
export function initProducts(productListId = 'productList') {
    const productList = document.getElementById(productListId);
    if (!productList) return;

    const productData = [
        { id: 'SKU001', name: 'Digital Lab Microscope', price: 1250.00, stock: 15, imageUrl: 'https://cdn.pixabay.com/photo/2014/10/23/18/12/laboratory-499388_1280.jpg', images: 3 },
        { id: 'SKU002', name: 'High-Speed Centrifuge', price: 4500.00, stock: 5, imageUrl: 'https://cdn.pixabay.com/photo/2016/06/17/00/01/centrifuge-1463135_1280.jpg', images: 2 },
        { id: 'SKU003', name: 'Precision pH Meter', price: 350.00, stock: 40, imageUrl: 'https://cdn.pixabay.com/photo/2017/08/04/18/59/ph-2581699_1280.jpg', images: 1 },
        { id: 'SKU004', name: 'Chemical Analyzer', price: 8900.00, stock: 3, imageUrl: 'https://cdn.pixabay.com/photo/2018/01/29/18/25/analyzer-3116812_1280.jpg', images: 4 },
    ];

    const createProductCard = (product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('draggable', 'true');
        card.setAttribute('data-id', product.id);
        
        // **التحديث: استخدام أيقونة Font Awesome لمنتج/صندوق**
        const placeholderIcon = '<i class="fas fa-box-open"></i>'; 

        card.innerHTML = `
            <div class="product-images">
                <img src="${product.imageUrl}" alt="${product.name} Image">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="sku">SKU: ${product.id} | Stock: ${product.stock}</p>
                <div class="product-details">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-customer-btn">Add to Customer</button>
                </div>
            </div>
        `;

        // Attach image error handler to show a nice placeholder when image fails to load
        const container = card.querySelector('.product-images');
        const img = container.querySelector('img');

        const handleError = () => {
            container.classList.add('no-image');
            container.innerHTML = placeholderIcon; // **استبدال SVG بالأيقونة الجديدة**
            img.removeEventListener('error', handleError); 
        };

        if (img) {
            img.addEventListener('error', handleError);
            // If image is already cached and failed, trigger handler
            if (!img.complete || img.naturalWidth === 0) {
                // نستخدم هنا شرطاً للتأكد من أننا لسنا في ملف `components/products.js` الذي أضفت إليه منتجاً اختبارياً
                if (product.imageUrl.includes('http')) {
                    img.dispatchEvent(new Event('error'));
                }
            }
        }
        return card;
    };

    // Render
    productData.forEach(product => productList.appendChild(createProductCard(product)));

    // Drag & Drop
    let dragSrcEl = null;

    function handleDragStart(e) {
        this.classList.add('dragging');
        dragSrcEl = this;
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/html', this.innerHTML); } catch (err) { /* some browsers may restrict */ }
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    function handleDrop(e) {
        e.stopPropagation();
        if (dragSrcEl !== this) {
            productList.insertBefore(dragSrcEl, this.nextSibling);
        }
        return false;
    }

    function handleDragEnd(e) {
        this.classList.remove('dragging');
        [...productList.children].forEach(card => card.classList.remove('over'));
    }

    const setupDragAndDrop = () => {
        const cards = productList.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.addEventListener('dragstart', handleDragStart);
            card.addEventListener('dragover', handleDragOver);
            card.addEventListener('drop', handleDrop);
            card.addEventListener('dragend', handleDragEnd);
        });
    };

    setupDragAndDrop();
}
