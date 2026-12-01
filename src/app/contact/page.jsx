import ContactForm from '../../components/ContactForm.jsx';

export const metadata = {
  alternates: {
    canonical: "/contact",
  },
  title: "Contact s4access | SAP Access Management Experts Team",
  description: "Contact s4access for expert SAP access management support. Discuss your requirements with our team and find the right approach for your organisation",
};



function Contact() {
  return (
    <div>
       
      
      <section className="contact-hero-section">
             
                <h1 className="extra-big-heading-text-white">
                  Contact Us
                </h1>
                <p className="text-white">
                 Curious to learn more about what we do? <br />

Let’s talk—just fill out the form and we’ll be in touch soon.

      
                </p>
      
      
        
          
      

      
            </section>
      
      
      <div className="contact-container">
      <div className="contact-content">
       
        <div className="contact-form-wrapper">
          <ContactForm />
        </div>
      </div>
    </div>
      
          </div>
  );
}

export default Contact;