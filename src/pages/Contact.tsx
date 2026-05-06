import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Linkedin, Github, Twitter } from 'lucide-react';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div className={styles.container}>
      <section className={styles.header}>
        <h1 className={styles.title}>Get In Touch</h1>
        <p className={styles.description}>
          Have a project in mind or want to collaborate? I'd love to hear from you.
        </p>
      </section>

      <div className={styles.content}>
        <div className={styles.contactInfo}>
          <h2 className={styles.infoTitle}>Let's Connect</h2>
          <p className={styles.infoDescription}>
            Feel free to reach out for collaborations or just a friendly hello
          </p>

          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <Mail className={styles.infoIcon} />
              <div>
                <h3 className={styles.infoLabel}>Email</h3>
                <a href="mailto:contact@example.com" className={styles.infoValue}>
                  contact@example.com
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <Phone className={styles.infoIcon} />
              <div>
                <h3 className={styles.infoLabel}>Phone</h3>
                <a href="tel:+1234567890" className={styles.infoValue}>
                  +1 (234) 567-890
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <MapPin className={styles.infoIcon} />
              <div>
                <h3 className={styles.infoLabel}>Location</h3>
                <span className={styles.infoValue}>San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className={styles.social}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Twitter"
            >
              <Twitter size={24} />
            </a>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="subject" className={styles.label}>Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message" className={styles.label}>Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={styles.textarea}
              rows={6}
              required
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            <Send size={20} />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}