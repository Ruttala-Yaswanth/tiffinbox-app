import React, { useState } from 'react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    { question: 'Can I pause my plan?', answer: 'Yes, you can pause or cancel your subscription anytime from your account dashboard without any penalties.' },
    { question: 'Do you handle food allergies?', answer: 'Absolutely! All our menu items are clearly labeled with allergen information. You can also contact our support team for customized meal plans.' },
    { question: 'When are deliveries made?', answer: 'We offer flexible delivery slots for lunch (12-2 PM) and dinner (7-9 PM) with real-time tracking available on our app.' },
    { question: 'What areas do you deliver to?', answer: 'We currently deliver to major cities including Mumbai, Delhi, Bangalore, Pune, and Hyderabad. Check our website for your specific area.' },
    { question: 'How do I customize my menu?', answer: 'You can customize your menu daily through our app or website. Select from 100+ items and build your perfect meal.' },
    { question: 'What is your refund policy?', answer: 'If you\'re not satisfied with your meal, contact us within 2 hours of delivery for a full refund or free replacement.' }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about Tiffinbox</p>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''} animate-fadeInUp stagger-${index + 1}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faq-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .faq-item {
          background: var(--white);
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-md);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          overflow: hidden;
        }

        .faq-item:hover {
          box-shadow: var(--shadow-md);
        }

        .faq-item.open {
          box-shadow: var(--shadow-lg);
        }

        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-lg);
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-dark);
          transition: color var(--transition-fast);
        }

        .faq-question:hover {
          color: var(--primary);
        }

        .faq-icon {
          font-size: 1.5rem;
          font-weight: 300;
          color: var(--primary);
          transition: transform var(--transition-base);
        }

        .faq-item.open .faq-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height var(--transition-base), padding var(--transition-base);
        }

        .faq-item.open .faq-answer {
          max-height: 500px;
          padding: 0 var(--spacing-lg) var(--spacing-lg);
        }

        .faq-answer p {
          color: var(--text-gray);
          line-height: 1.7;
          margin: 0;
        }
      `}</style>
    </section>
  )
}

export default FAQ