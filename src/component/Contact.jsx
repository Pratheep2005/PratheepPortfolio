export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-panel">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something reliable.</h2>
        </div>

        <div className="contact-grid">
          <a className="contact-item" href="https://mailto:mervinmervin@gmail.com">
            <img src="./email.png" alt="" className="logo" />
            <span>Email</span>
          </a>
          <a className="contact-item" href="https://github.com/mervin-06/" target="_blank" rel="noreferrer">
            <img src="./github.png" alt="" className="logo" />
            <span>GitHub</span>
          </a>
          <a className="contact-item" href="https://linkedin.com/in/mervin" target="_blank" rel="noreferrer">
            <img src="./linkedin.png" alt="" className="logo" />
            <span>LinkedIn</span>
          </a>
          <a className="contact-item" href="https://wa.me/919840263365" target="_blank" rel="noreferrer">
            <img src="./whatsapp.png" alt="" className="logo" />
            <span> WhatsApp </span>
            Contact me!
          </a>
        </div>
      </div>
    </section>
  );
}
