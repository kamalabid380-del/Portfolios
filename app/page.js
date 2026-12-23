const services = [
  { number: "01", title: "Social Media Marketing", description: "Grow your online presence with thoughtful social media strategy and content for Facebook, Instagram, and Pinterest." },
  { number: "02", title: "3D Logo Designing", description: "Give your brand a distinctive identity with premium 3D logos, gold finishes, and polished visual presentation." }
];

export default function HomePage() {
  return (
    <main>
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="/">AK<span>.</span></a>
        <div className="navLinks"><a href="#home">Home</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      </nav>
      <section className="hero container" id="home">
        <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
        <h1>Build a brand<br /><span>that stands out.</span></h1>
        <p className="heroCopy">Social Media Marketing Expert &amp; 3D Logo Designer</p>
        <a className="goldButton" href="#contact">Let&apos;s work together <span>↗</span></a>
        <div className="heroNote"><span /> INDEPENDENT CREATIVE PROFESSIONAL · LAHORE, PAKISTAN</div>
      </section>
      <section className="section container" id="services">
        <div className="sectionIntro"><p className="eyebrow">WHAT I DO</p><h2>Services built around<br /><span>your next step.</span></h2></div>
        <div className="serviceGrid">{services.map((service) => <article className="serviceCard" key={service.number}><p className="serviceNumber">{service.number}</p><h3>{service.title}</h3><p>{service.description}</p></article>)}</div>
      </section>
      <section className="aboutBand" id="about"><div className="container aboutInner"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Creative thinking.<br /><span>Measurable growth.</span></h2><p>I help businesses strengthen their online presence through social media marketing, and create premium 3D logos that make brands memorable.</p></div></section>
      <section className="section container contact" id="contact"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s create<br /><span>something great.</span></h2><a className="goldButton" href="mailto:abidkamal336@gmail.com">abidkamal336@gmail.com <span>↗</span></a><p className="contactMeta">WhatsApp: +92 330 6669487 · Lahore, Pakistan</p></section>
      <footer className="footer container"><a className="brand" href="/">AK<span>.</span></a><p>© {new Date().getFullYear()} Abid Kamal. All rights reserved.</p></footer>
    </main>
  );
}
