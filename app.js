// 全局状态
let cart = [];
let orders = [];
let currentCategory = 'all';
let searchKeyword = '';

// DOM 元素
const menuGrid = document.getElementById('menu-grid');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const ordersList = document.getElementById('orders-list');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('submit-modal');
const previewItems = document.getElementById('preview-items');

// 分类按钮
const categoryButtons = document.querySelectorAll('.filter-btn');
// 标签页按钮
const tabButtons = document.querySelectorAll('.tab-btn');
// 标签页内容
const sections = document.querySelectorAll('.section');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    renderCart();
    renderOrders();
    setupEventListeners();
    loadFromLocalStorage();
});

// 设置事件监听器
function setupEventListeners() {
    // 分类筛选
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategory = btn.dataset.category;
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu();
        });
    });

    // 标签页切换
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(`${tabId}-section`).classList.add('active');
        });
    });

    // 搜索功能
    searchInput.addEventListener('input', (e) => {
        searchKeyword = e.target.value;
        renderMenu();
    });

    // 提交订单按钮
    document.getElementById('submit-btn').addEventListener('click', openModal);
    
    // 弹窗控制
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    document.getElementById('confirm-submit').addEventListener('click', submitOrder);
    
    // 点击弹窗外部关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// 渲染菜单
function renderMenu() {
    let dishes = getDishesByCategory(currentCategory);
    
    if (searchKeyword) {
        dishes = dishes.filter(dish => 
            dish.name.includes(searchKeyword) || 
            dish.description.includes(searchKeyword)
        );
    }
    
    menuGrid.innerHTML = dishes.map(dish => createDishCard(dish)).join('');
}

// 创建菜品卡片
function createDishCard(dish) {
    const categoryNames = {
        sichuan: '川菜',
        jiangxi: '江西菜',
        guizhou: '贵州菜'
    };
    
    const category = Object.entries(menuData).find(([key, items]) => 
        items.some(item => item.id === dish.id)
    )?.[0] || 'other';
    
    const categoryName = categoryNames[category] || '其他';
    const isInCart = cart.some(item => item.id === dish.id);
    
    return `
        <div class="dish-card" data-id="${dish.id}">
            <div class="dish-category">${categoryName}</div>
            <div class="dish-info">
                <h3 class="dish-name">${dish.name}</h3>
                <p class="dish-description">${dish.description}</p>
                <div class="dish-tags">
                    ${dish.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="dish-footer">
                    <span class="dish-price">¥${dish.price}</span>
                    <button class="add-btn ${isInCart ? 'added' : ''}" 
                            onclick="toggleCart(${dish.id})">
                        ${isInCart ? '已添加' : '加入点菜'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// 切换购物车状态
function toggleCart(dishId) {
    const dishIndex = cart.findIndex(item => item.id === dishId);
    
    if (dishIndex > -1) {
        cart.splice(dishIndex, 1);
    } else {
        const dish = getAllDishes().find(d => d.id === dishId);
        if (dish) {
            cart.push({...dish});
        }
    }
    
    renderMenu();
    renderCart();
    saveToLocalStorage();
}

// 渲染购物车
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>还没有选择任何菜品</p>
                <button class="back-to-menu-btn" onclick="switchToMenu()">去点菜</button>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-desc">${item.description}</p>
                    <span class="cart-item-price">¥${item.price}</span>
                </div>
                <button class="remove-btn" onclick="toggleCart(${item.id})">删除</button>
            </div>
        `).join('');
    }
    
    cartCount.textContent = cart.length;
}

// 切换到菜单页面
function switchToMenu() {
    tabButtons.forEach(btn => {
        if (btn.dataset.tab === 'menu') {
            btn.click();
        }
    });
}

// 打开提交弹窗
function openModal() {
    if (cart.length === 0) {
        alert('请先选择菜品');
        return;
    }
    
    // 渲染预览
    previewItems.innerHTML = cart.map(item => `
        <li>${item.name} - ¥${item.price}</li>
    `).join('');
    
    modal.classList.add('active');
}

// 关闭弹窗
function closeModal() {
    modal.classList.remove('active');
}

// 提交订单
function submitOrder() {
    const dinerName = document.getElementById('diner-name').value.trim();
    const mealType = document.getElementById('meal-type').value;
    const remark = document.getElementById('remark').value.trim();
    
    if (!dinerName) {
        alert('请填写用餐人姓名');
        return;
    }
    
    const order = {
        id: Date.now(),
        dinerName,
        mealType,
        remark,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + item.price, 0),
        status: 'pending',
        createTime: new Date().toLocaleString('zh-CN')
    };
    
    orders.unshift(order);
    cart = [];
    
    renderCart();
    renderOrders();
    renderMenu();
    saveToLocalStorage();
    closeModal();
    
    // 清空表单
    document.getElementById('diner-name').value = '';
    document.getElementById('remark').value = '';
    document.getElementById('meal-type').value = 'lunch';
    
    // 切换到订单页面
    tabButtons.forEach(btn => {
        if (btn.dataset.tab === 'orders') {
            btn.click();
        }
    });
    
    alert('订单提交成功！');
}

// 渲染订单列表
function renderOrders() {
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-orders">
                <p>还没有订单记录</p>
            </div>
        `;
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <h4>订单 #${order.id.toString().slice(-6)}</h4>
                <span class="order-time">${order.createTime}</span>
            </div>
            <div class="order-info">
                <p><strong>用餐人：</strong>${order.dinerName}</p>
                <p><strong>餐次：</strong>${order.mealType === 'lunch' ? '午餐' : order.mealType === 'dinner' ? '晚餐' : '其他'}</p>
                ${order.remark ? `<p><strong>备注：</strong>${order.remark}</p>` : ''}
            </div>
            <div class="order-items">
                <h5>已选菜品：</h5>
                <ul>
                    ${order.items.map(item => `
                        <li>${item.name} - ¥${item.price}</li>
                    `).join('')}
                </ul>
            </div>
            <div class="order-footer">
                <span class="order-total">总计：¥${order.total}</span>
                <span class="order-status">${order.status === 'pending' ? '待处理' : '已完成'}</span>
            </div>
        </div>
    `).join('');
}

// 本地存储
function saveToLocalStorage() {
    localStorage.setItem('familyOrderCart', JSON.stringify(cart));
    localStorage.setItem('familyOrderOrders', JSON.stringify(orders));
}

function loadFromLocalStorage() {
    const savedCart = localStorage.getItem('familyOrderCart');
    const savedOrders = localStorage.getItem('familyOrderOrders');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
        renderMenu();
    }
    
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
        renderOrders();
    }
}

// 使函数全局可用
window.toggleCart = toggleCart;
window.switchToMenu = switchToMenu;
