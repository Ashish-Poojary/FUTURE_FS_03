import React from 'react';

function Menu() {
  const menuItems = [
    {
      id: 1,
      name: "French Vanilla Cold Coffee",
      price: "₹310",
      desc: "Chilled premium coffee blend infused with real French vanilla bean.",
      img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      name: "Classic Chocolate Eclair",
      price: "₹240",
      desc: "Choux pastry filled with crème pâtissière and glazed with dark Belgian chocolate.",
      img: "https://i.pinimg.com/originals/7c/ce/ad/7cceadcba635b9cb0139647cf2e5b7d7.jpg"
    },
    {
      id: 3,
      name: "Parisian Butter Croissant",
      price: "₹180",
      desc: "Classic French pastry, baked golden-brown with 100% pure butter.",
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 4,
      name: "Signature Hazelnut Latte",
      price: "₹290",
      desc: "Rich espresso with steamed velvety milk and roasted hazelnut essence.",
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 5,
      name: "Chocolate Tiramisu",
      price: "₹350",
      desc: "Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cocoa.",
      img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 6,
      name: "Cheesy Garlic Bread",
      price: "₹220",
      desc: "Toasted baguette slices topped with garlic butter and melted mozzarella.",
      // Updated with your new high-quality aesthetic link
      img: "https://mlfivbnr9qbe.i.optimole.com/cb:TBsk.54df1/w:750/h:1000/q:75/dpr:1.3/g:sm/f:best/https://petitepanini.com/wp-content/uploads/2025/06/FKic49K8Q7-8OkbFtX2A5w.webp"
    },
    {
      id: 7,
      name: "Crispy Onion Rings",
      price: "₹190",
      desc: "Golden fried onion rings seasoned with sea salt, served with dip.",
      img: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 8,
      name: "Avocado Sourdough Tartine",
      price: "₹450",
      desc: "Toasted artisan sourdough topped with creamy avocado and chili flakes.",
      img: "https://i.pinimg.com/originals/0d/9e/e7/0d9ee71316a6b888c543dfd75a285273.webp"
    }
  ];

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <h2>Concu Signatures</h2>
        <p className="section-subtitle">Curated for the refined palate.</p>
        <div className="menu-grid">
          {menuItems.map(item => (
            <div className="menu-card" key={item.id}>
              <div className="card-image">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="card-info">
                <h3>{item.name} <span className="price">{item.price}</span></h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;