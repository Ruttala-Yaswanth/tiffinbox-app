import React from 'react'

const Menu = () => {
  const menuItems = [
    { name: 'Dal Tadka Combo', description: 'Yellow lentils with rice, roti, and pickle', price: '₹120', image: '🍛', calories: '450 cal', tag: 'Popular' },
    { name: 'Paneer Butter Masala', description: 'Cottage cheese curry with naan and salad', price: '₹160', image: '🍲', calories: '520 cal', tag: 'Bestseller' },
    { name: 'Veg Biryani Box', description: 'Aromatic rice with mixed vegetables and raita', price: '₹140', image: '🍱', calories: '480 cal', tag: 'Chef Special' },
    { name: 'Rajma Chawal', description: 'Kidney beans curry with steamed rice', price: '₹110', image: '🥘', calories: '420 cal', tag: 'Healthy' },
    { name: 'Mix Veg Curry', description: 'Seasonal vegetables with chapati', price: '₹130', image: '🥗', calories: '380 cal', tag: 'Light' },
    { name: 'Chole Bhature', description: 'Chickpea curry with fried bread', price: '₹150', image: '🍽️', calories: '550 cal', tag: 'Weekend Special' }
  ]

  return (
    <section id="menu" className="section bg-gray">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <h2>Today's Special Menu</h2>
          <p>Explore our delicious variety of homemade meals</p>
        </div>
        <div className="grid-3">
          {menuItems.map((item, index) => (
            <article key={index} className={`menu-card animate-scaleIn stagger-${index + 1}`}>
              <div className="menu-tag">{item.tag}</div>
              <div className="menu-image">{item.image}</div>
              <div className="menu-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="menu-meta">
                  <span className="calories">{item.calories}</span>
                  <span className="price">{item.price}</span>
                </div>
                <button className="btn btn-primary btn-full">Add to Cart</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .menu-card {
          background: var(--white);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          display: flex;
          flex-direction: column;
          position: relative;
          will-change: transform;
        }

        .menu-card:hover {
          transform: translateY(-12px);
          box-shadow: var(--shadow-xl);
        }

        .menu-tag {
          position: absolute;
          top: var(--spacing-sm);
          right: var(--spacing-sm);
          background: var(--primary);
          color: var(--white);
          padding: 0.375rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 600;
          z-index: 2;
        }

        .menu-image {
          background: linear-gradient(135deg, var(--primary-light) 0%, var(--primary) 100%);
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
        }

        .menu-info {
          padding: var(--spacing-lg);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          flex: 1;
        }

        .menu-info h3 {
          font-size: 1.25rem;
          margin-bottom: 0;
        }

        .menu-info p {
          font-size: 0.875rem;
          margin-bottom: 0;
        }

        .menu-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-sm) 0;
          border-top: 1px solid var(--border-light);
          margin-top: auto;
        }

        .calories {
          font-size: 0.875rem;
          color: var(--text-gray);
          background: var(--bg-light);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
        }

        .price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary);
        }
      `}</style>
    </section>
  )
}

export default Menu