const menuToggle = document.getElementById('menuToggle');
const dropdownMenu = document.getElementById('dropdownMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = dropdownMenu.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (event) => {
  if (!menuToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
    dropdownMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

dropdownMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    dropdownMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const products = [
  {
    category: 'بسته واژگان',
    name: 'پک ۵۰۴ واژه ضروری',
    description: 'واژه‌های کاربردی برای گسترش دایره لغات انگلیسی.',
    price: 'در حال آماده‌سازی',
    number: '504',
    label: 'ESSENTIAL WORDS',
    color: '#304b3d'
  },
  {
    category: 'تمرین روزانه',
    name: 'دفتر برنامه‌ریزی انگلیسی',
    description: 'برای ثبت هدف‌ها، تمرین‌ها و مرور پیشرفت هفتگی.',
    price: 'به‌زودی',
    number: '30',
    label: 'DAYS OF ENGLISH',
    color: '#8c6047'
  },
  {
    category: 'یادگیری گرامر',
    name: 'مجموعه گرامر کاربردی',
    description: 'مفاهیم مهم گرامر همراه با مثال و تمرین مرحله‌ای.',
    price: 'به‌زودی',
    number: 'GRAM',
    label: 'PRACTICE & LEARN',
    color: '#53677b'
  }
];

let currentProduct = 0;
const productVisual = document.getElementById('productVisual');
const productCategory = document.getElementById('productCategory');
const productName = document.getElementById('productName');
const productDescription = document.getElementById('productDescription');
const productPrice = document.getElementById('productPrice');
const slideCount = document.getElementById('slideCount');
const dots = [...document.querySelectorAll('#sliderDots span')];

function showProduct(index) {
  const product = products[index];
  productCategory.textContent = product.category;
  productName.textContent = product.name;
  productDescription.textContent = product.description;
  productPrice.textContent = product.price;
  productVisual.querySelector('.book-cover').style.background = product.color;
  productVisual.querySelector('.book-cover strong').textContent = product.number;
  productVisual.querySelector('.book-cover span').textContent = product.label;
  slideCount.textContent = `0${index + 1} / 0${products.length}`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
}

setInterval(() => {
  currentProduct = (currentProduct + 1) % products.length;
  showProduct(currentProduct);
}, 5000);

const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('avira-theme');
if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
themeToggle.addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
  if (dark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('avira-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('avira-theme', 'light');
  }
});
