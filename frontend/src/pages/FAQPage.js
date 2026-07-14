import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import axios from 'axios';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const FAQPage = () => {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/faq`);
      setFaqs(data);
    } catch (error) {
      console.error('Failed to fetch FAQs:', error);
    }
  };

  const defaultFAQs = [
    {
      question: 'How much do tattoos cost?',
      answer: 'Pricing varies based on size, complexity, and placement. Small tattoos start around $100, while larger custom pieces can range from $500 to several thousand. Contact me for a personalized quote based on your design.',
    },
    {
      question: 'How long does a tattoo session take?',
      answer: 'Session length depends on the tattoo size and detail. Small tattoos may take 1-2 hours, while larger pieces can require multiple 4-6 hour sessions. I\'ll provide an estimated timeline during your consultation.',
    },
    {
      question: 'Does getting a tattoo hurt?',
      answer: 'Pain levels vary by individual and placement. Areas with more muscle and fat are generally less painful than bony areas. Most clients describe it as manageable discomfort. I work efficiently to minimize your time in the chair.',
    },
    {
      question: 'What should I do before my tattoo appointment?',
      answer: 'Get a good night\'s sleep, eat a full meal before your session, stay hydrated, avoid alcohol for 24 hours prior, and wear comfortable clothing that provides easy access to the tattoo area.',
    },
    {
      question: 'How do I care for my new tattoo?',
      answer: 'Keep it clean and moisturized, avoid sun exposure, don\'t scratch or pick at it, and follow the detailed aftercare instructions I provide. Proper aftercare is crucial for optimal healing and color retention.',
    },
    {
      question: 'Can I bring my own design?',
      answer: 'Absolutely! I love working with client ideas and reference images. I\'ll refine and adapt your design to ensure it works well as a tattoo and fits your body perfectly.',
    },
    {
      question: 'Do you require a deposit?',
      answer: 'Yes, a non-refundable deposit is required to book your appointment. The deposit amount varies based on the project size and goes toward your final tattoo cost.',
    },
    {
      question: 'How old do I need to be to get a tattoo?',
      answer: 'You must be 18 years or older with valid government-issued ID. No exceptions, even with parental consent.',
    },
    {
      question: 'Do you do cover-ups?',
      answer: 'Yes! I specialize in transforming old or unwanted tattoos into beautiful new artwork. Cover-ups require careful planning, and I\'ll work with you to create a design that effectively conceals the original tattoo.',
    },
    {
      question: 'Can I get a tattoo if I have sensitive skin?',
      answer: 'In most cases, yes. If you have specific skin conditions or allergies, consult with your doctor first. Let me know about any concerns during your consultation.',
    },
  ];

  const displayFAQs = faqs.length > 0 ? faqs : defaultFAQs;

  return (
    <div className="min-h-screen flyer-bg pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.4em] font-bold uppercase flyer-cream mb-4">
            Got Questions?
          </p>
          <h1 className="brush-font text-6xl sm:text-8xl uppercase" data-testid="faq-heading">
            <span className="flyer-cream">F</span><span className="flyer-red">A</span><span className="flyer-cream">Q</span>
          </h1>
          <div className="w-32 h-1 bg-flyer-red mx-auto mt-6 mb-6"></div>
          <p className="text-lg flyer-cream/70">
            Everything you need to know about the tattoo process.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-testid="faq-list"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {displayFAQs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-black border-2 border-flyer-red/30 px-6 py-2 hover:border-flyer-red transition-colors"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left brush-font text-flyer-cream uppercase tracking-wide text-xl hover:text-flyer-red transition-colors hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="flyer-cream/70 leading-relaxed pt-4 pb-2 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-black border-2 border-flyer-red/30 p-8 text-center"
        >
          <h3 className="brush-font text-3xl uppercase mb-4">
            <span className="flyer-cream">Still Have </span>
            <span className="flyer-red">Questions?</span>
          </h3>
          <p className="flyer-cream/70 mb-6">
            Don't hesitate to reach out. I'm here to help you feel confident about your tattoo decision.
          </p>
          <a
            href="/contact"
            data-testid="faq-contact-button"
            className="bg-flyer-red hover:bg-red-800 text-white px-8 py-3 rounded-none brush-font tracking-wide uppercase text-base transition-colors inline-block"
          >
            Contact Me
          </a>
        </motion.div>
      </div>
    </div>
  );
};