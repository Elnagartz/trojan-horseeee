const buyBtns = document.querySelectorAll('.buyBtn');
let cart = JSON.parse(localStorage.getItem('trojan_cart')||'[]');
function renderCart(){ console.log('Cart:', cart); }
buyBtns.forEach(b=> b.addEventListener('click', (e)=>{
  const art = e.target.closest('article');
  const name = art.querySelector('h4')?.innerText || 'Item';
  const price = art.querySelector('.font-bold')?.innerText.replace('EGP ','') || '0';
  cart.push({name, price});
  localStorage.setItem('trojan_cart', JSON.stringify(cart));
  renderCart();
}));
