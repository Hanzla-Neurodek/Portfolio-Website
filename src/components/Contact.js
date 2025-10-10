import React, { useState, useEffect } from 'react';
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaLinkedin, 
  FaGithub, 
  FaTwitter,
  FaPaperPlane,
  FaUser,
  FaComment,
  FaCheckCircle,
  FaExclamationCircle
} from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({
    type: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("mFWRBjJKQQwyf3XpT");
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      // EmailJS configuration
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || 'Contact Form Message',
        message: formData.message,
        to_name: 'Hanzla Bin Shakeel'
      };

      // Send email using EmailJS
      await emailjs.send(
        'service_stusym8',
        'template_4v6yrzb',
        templateParams,
        'mFWRBjJKQQwyf3XpT'
      );
      
      setFormStatus({
        type: 'success',
        message: 'Thank you for your message! I\'ll get back to you soon.'
      });
      
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormStatus({
        type: 'error',
        message: 'Sorry, there was an error sending your message. Please try again or contact me directly at hanzlabinshakiil@gmail.com'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "hanzlabinshakiil@gmail.com",
      link: "mailto:hanzlabinshakiil@gmail.com"
    },
    {
      icon: <FaPhone />,
      title: "Phone",
      value: "+92 309 4665363",
      link: "tel:+923094665363"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Lahore, Punjab, Pakistan",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/hanzla-bin-shakeel-746545269?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "#0077B5"
    },
    {
      icon: <FaGithub />,
      name: "GitHub",
      url: "https://github.com/hanzlashakeel",
      color: "#333"
    },
    {
      icon: <FaTwitter />,
      name: "Twitter",
      url: "https://twitter.com/hanzlashakeel",
      color: "#1DA1F2"
    }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className={`section-header ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            I'm always interested in new opportunities and exciting projects. Let's connect!
          </p>
        </div>

        <div className="contact-content">
          <div className={`contact-info ${isVisible ? 'animate-fadeInLeft' : ''}`}>
            <div className="info-card card">
              <h3>Let's Start a Conversation</h3>
              <p>
                I'm currently working as an Associate Web Developer at Neurodek and also available 
                for freelance projects. Whether you need a MERN Stack developer, WordPress specialist, 
                or want to discuss opportunities, I'd love to hear from you. Feel free to reach out 
                through any of the channels below.
              </p>
              
              <div className="contact-details">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-item">
                    <div className="contact-icon">
                      {info.icon}
                    </div>
                    <div className="contact-text">
                      <h4>{info.title}</h4>
                      <a href={info.link} className="contact-link">
                        {info.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="social-card card">
              <h3>Follow Me</h3>
              <p>Connect with me on social media for updates and insights.</p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--social-color': social.color }}
                    aria-label={social.name}
                  >
                    {social.icon}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={`contact-form-container ${isVisible ? 'animate-fadeInRight' : ''}`}>
            <div className="form-card card">
              <h3>Send Me a Message</h3>
              <p>Fill out the form below and I'll get back to you as soon as possible.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    <FaUser className="label-icon" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <FaEnvelope className="label-icon" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    <FaComment className="label-icon" />
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    <FaComment className="label-icon" />
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Tell me about your project or just say hello..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                {formStatus.message && (
                  <div className={`form-status ${formStatus.type}`}>
                    {formStatus.type === 'success' ? (
                      <FaCheckCircle className="status-icon" />
                    ) : (
                      <FaExclamationCircle className="status-icon" />
                    )}
                    <span>{formStatus.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary form-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="btn-icon" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className={`contact-cta ${isVisible ? 'animate-fadeInUp' : ''}`}>
          <div className="cta-card card">
            <h3>Ready to Work Together?</h3>
            <p>
              I'm currently working at Neurodek and also available for freelance work. 
              Whether you need a MERN Stack developer, Full-Stack web developer, WordPress specialist, 
              or someone to bring your ideas to life with modern, scalable solutions, I'm here to help.
            </p>
            <div className="cta-buttons">
              <a 
                href="mailto:hanzlabinshakiil@gmail.com" 
                className="btn btn-primary"
              >
                <FaEnvelope className="btn-icon" />
                Send Email
              </a>
              <a 
                href="/resume.pdf" 
                download="Hanzla_Bin_Shakeel_Resume.pdf"
                className="btn btn-outline"
              >
                <FaUser className="btn-icon" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
