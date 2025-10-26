import React from 'react'

const Plans = () => {
  const plans = [
    {
      name: 'Basic',
      price: '₹99',
      period: 'per day',
      description: 'Perfect for individuals',
      features: ['1 meal per day', 'Choose from 20+ items', 'Standard delivery', 'Email support', 'No contract'],
      popular: false
    },
    {
      name: 'Premium',
      price: '₹179',
      period: 'per day',
      description: 'Most popular choice',
      features: ['2 meals per day', 'Choose from 50+ items', 'Priority delivery', 'WhatsApp support', 'Weekly customization', 'Free dessert'],
      popular: true
    },
    {
      name: 'Family',
      price: '₹299',
      period: 'per day',
      description: 'Best value for families',
      features: ['4 meals per day', 'Full menu access', 'Express delivery', '24/7 phone support', 'Daily customization', 'Free snacks & dessert', 'Special occasions menu'],
      popular: false
    }
  ]

  return (
    <section id="plans" className="section">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <h2>Choose Your Perfect Plan</h2>
          <p>Flexible subscription plans to suit your needs and budget</p>
        </div>
        <div className="grid-3">
          {plans.map((plan, index) => (
            <div key={index} className={`plan-card ${plan.popular ? 'popular' : ''} animate-scaleIn stagger-${index + 1}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">/{plan.period}</span>
                </div>
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} btn-full`}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .plan-card {
          background: var(--white);
          border-radius: var(--radius-xl);
          padding: var(--spacing-xl);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          display: flex;
          flex-direction: column;
          position: relative;
          border: 2px solid var(--border-light);
          will-change: transform;
        }

        .plan-card:hover {
          transform: translateY(-12px);
          box-shadow: var(--shadow-xl);
          border-color: var(--primary);
        }

        .plan-card.popular {
          border-color: var(--primary);
          transform: scale(1.05);
          box-shadow: var(--shadow-xl);
        }

        .popular-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          color: var(--white);
          padding: 0.5rem 1.5rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .plan-header {
          text-align: center;
          margin-bottom: var(--spacing-lg);
          padding-bottom: var(--spacing-lg);
          border-bottom: 1px solid var(--border-light);
        }

        .plan-header h3 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-xs);
        }

        .plan-description {
          font-size: 0.875rem;
          color: var(--text-gray);
          margin-bottom: var(--spacing-md);
        }

        .plan-price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.25rem;
        }

        .price {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--primary);
        }

        .period {
          font-size: 0.875rem;
          color: var(--text-gray);
        }

        .plan-features {
          list-style: none;
          padding: 0;
          margin: 0 0 var(--spacing-lg) 0;
          flex: 1;
        }

        .plan-features li {
          padding: var(--spacing-sm) 0;
          color: var(--text-gray);
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-size: 0.875rem;
        }

        .check-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--success);
          color: var(--white);
          font-size: 0.75rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        @media (max-width: 1024px) {
          .plan-card.popular {
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  )
}

export default Plans