import React from 'react'

const Features = () => {
  const features = [
    {
      icon: '👨‍🍳',
      title: 'Expert Chefs',
      description: 'Our experienced chefs prepare every meal with love and care, using traditional recipes.'
    },
    {
      icon: '🥬',
      title: 'Fresh Ingredients',
      description: 'We source only the freshest, locally-grown ingredients to ensure quality and taste.'
    },
    {
      icon: '💪',
      title: 'Nutritious Meals',
      description: 'Balanced meals designed by nutritionists to keep you healthy and energized.'
    },
    {
      icon: '🚚',
      title: 'On-Time Delivery',
      description: 'Your meals delivered hot and fresh, right when you need them, every single day.'
    }
  ]

  return (
    <section id="features" className="section bg-gray">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <h2>Why Choose Tiffinbox?</h2>
          <p>We bring homemade goodness to your doorstep with care and consistency</p>
        </div>
        <div className="grid-4">
          {features.map((feature, index) => (
            <div key={index} className={`card animate-scaleIn stagger-${index + 1}`}>
              <div className="card-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features