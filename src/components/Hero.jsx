import React from 'react'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="badge animate-fadeIn stagger-1">
              ✨ Fresh & Healthy Meals
            </div>
            <h1 className="animate-fadeInUp stagger-2">
              Homemade Goodness<br />
              <span className="text-primary">Delivered Daily</span>
            </h1>
            <p className="hero-description animate-fadeInUp stagger-3">
              Experience the authentic taste of home-cooked meals. Subscribe to our tiffin service and enjoy nutritious, delicious food delivered right to your doorstep every day.
            </p>
            <div className="hero-cta animate-fadeInUp stagger-4">
              <button className="btn btn-primary">Start Your Subscription</button>
              <button className="btn btn-outline">View Menu</button>
            </div>
            <div className="hero-stats animate-fadeInUp stagger-5">
              <div className="stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">4.9</div>
                <div className="stat-label">Average Rating</div>
              </div>
              <div className="stat">
                <div className="stat-number">100+</div>
                <div className="stat-label">Menu Items</div>
              </div>
            </div>
          </div>
          <div className="hero-visual animate-scaleIn stagger-3">
            <div className="food-container">
              <div className="food-circle food-1">🍛</div>
              <div className="food-circle food-2">🍲</div>
              <div className="food-circle food-3">🥗</div>
              <div className="food-circle food-4">🍱</div>
              <div className="food-circle food-5">🥘</div>
              <div className="hero-main-dish">
                <div className="dish-plate"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          padding: calc(var(--spacing-3xl) + 60px) 0 var(--spacing-3xl);
          background: linear-gradient(180deg, var(--bg-light) 0%, var(--white) 100%);
          overflow: hidden;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
          align-items: center;
        }

        .hero-text {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .hero h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1.1;
        }

        .hero-description {
          font-size: 1.125rem;
          color: var(--text-gray);
          line-height: 1.7;
          max-width: 500px;
        }

        .hero-cta {
          display: flex;
          gap: var(--spacing-sm);
          flex-wrap: wrap;
          margin-top: var(--spacing-md);
        }

        .hero-stats {
          display: flex;
          gap: var(--spacing-xl);
          margin-top: var(--spacing-xl);
          padding-top: var(--spacing-xl);
          border-top: 1px solid var(--border-light);
        }

        .stat {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary);
          line-height: 1;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-gray);
          margin-top: 0.25rem;
        }

        .hero-visual {
          position: relative;
          height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .food-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .food-circle {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          box-shadow: var(--shadow-lg);
          animation: float 3s ease-in-out infinite;
        }

        .food-1 { top: 10%; left: 15%; animation-delay: 0s; }
        .food-2 { top: 20%; right: 10%; animation-delay: 0.5s; }
        .food-3 { bottom: 25%; left: 5%; animation-delay: 1s; }
        .food-4 { bottom: 15%; right: 15%; animation-delay: 1.5s; }
        .food-5 { top: 50%; left: 50%; transform: translate(-50%, -50%); animation-delay: 0.75s; }

        .hero-main-dish {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .dish-plate {
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          box-shadow: var(--shadow-xl), 0 0 60px rgba(255, 107, 53, 0.3);
          animation: pulse 2s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .hero {
            padding: calc(var(--spacing-2xl) + 60px) 0 var(--spacing-2xl);
          }
          .hero-content {
            grid-template-columns: 1fr;
          }
          .hero-text {
            text-align: center;
            align-items: center;
          }
          .hero-cta {
            justify-content: center;
          }
          .hero-visual {
            height: 400px;
          }
          .food-circle {
            width: 60px;
            height: 60px;
            font-size: 2rem;
          }
          .dish-plate {
            width: 200px;
            height: 200px;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero