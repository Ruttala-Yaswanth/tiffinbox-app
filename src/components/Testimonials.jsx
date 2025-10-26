import React from 'react'

const Testimonials = () => {
  const testimonials = [
    { name: 'Priya Sharma', role: 'Software Engineer', image: '👩‍💼', rating: 5, text: "Tiffinbox has been a lifesaver! As a working professional, I don't have time to cook, but I don't want to compromise on healthy eating. The food tastes just like home!" },
    { name: 'Rahul Verma', role: 'Student', image: '👨‍🎓', rating: 5, text: "Being away from home, I really missed mom's cooking. Tiffinbox fills that gap perfectly. The quality and taste are consistently amazing!" },
    { name: 'Anjali Patel', role: 'Entrepreneur', image: '👩‍💻', rating: 5, text: "The variety in their menu is incredible! I've been subscribing for 6 months now and never get bored. Plus, the delivery is always punctual." },
    { name: 'Amit Kumar', role: 'Fitness Trainer', image: '👨‍⚕️', rating: 5, text: "As a fitness professional, I appreciate their focus on nutrition. The meals are perfectly balanced with the right portions. Highly recommend!" },
    { name: 'Sneha Reddy', role: 'Marketing Manager', image: '👩‍💼', rating: 5, text: "Affordable, delicious, and convenient! The customer service is also top-notch. They accommodated my dietary restrictions without any hassle." },
    { name: 'Vikram Singh', role: 'Doctor', image: '👨‍⚕️', rating: 5, text: "With my irregular work hours, Tiffinbox ensures I never skip meals. The food is hygienic, fresh, and reminds me of home-cooked goodness." }
  ]

  return (
    <section id="testimonials" className="section bg-gray">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <h2>What Our Customers Say</h2>
          <p>Join thousands of happy customers enjoying homemade meals every day</p>
        </div>
        <div className="grid-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`testimonial-card animate-fadeInUp stagger-${index + 1}`}>
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonial-card {
          background: var(--white);
          border-radius: var(--radius-xl);
          padding: var(--spacing-lg);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          will-change: transform;
        }

        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-xl);
        }

        .testimonial-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-sm);
        }

        .testimonial-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-light) 0%, var(--primary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .testimonial-info h4 {
          font-size: 1rem;
          margin: 0;
          color: var(--text-dark);
        }

        .testimonial-info p {
          font-size: 0.875rem;
          color: var(--text-gray);
          margin: 0;
        }

        .testimonial-rating {
          display: flex;
          gap: 0.25rem;
          margin-bottom: var(--spacing-xs);
        }

        .testimonial-text {
          color: var(--text-gray);
          line-height: 1.7;
          font-size: 0.875rem;
          font-style: italic;
        }
      `}</style>
    </section>
  )
}

export default Testimonials