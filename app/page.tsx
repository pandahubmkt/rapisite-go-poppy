"use client";

import { useEffect } from "react";

export default function Home() {
  const whatsappLink = "https://wa.me/5515998050051?text=Olá Go Poppy, gostaria de agendar um totem para meu evento!";

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <img src="/logo.jpeg" alt="Go Poppy Logo" style={{borderRadius: '8px'}} />
          <span style={{fontWeight: 800, letterSpacing: '-0.02em'}}>GO POPPY</span>
        </div>
        <ul className="nav-links">
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#diferenciais">Diferenciais</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
        <a href={whatsappLink} target="_blank" className="btn btn-primary" style={{ padding: "0.6rem 1.5rem", fontSize: "0.75rem" }}>
          Reservar Data
        </a>
      </nav>

      <header className="hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1768889828432-66e66768d53d?auto=format&fit=crop&q=80&w=2000')" }}>
        <div className="container">
          <div className="hero-content">
            <h1 className="animate-up">
              <span className="hero-part1" style={{fontSize: '2rem', display: 'block', fontWeight: 700}}>A sua voz cria</span>
              <span className="drama-text" style={{fontSize: '6.5rem', display: 'block', lineHeight: 0.9, color: 'var(--accent)'}}>Desenhos.</span>
            </h1>
            <p className="animate-up" style={{margin: '2rem 0', maxWidth: '550px', fontSize: '1.2rem', opacity: 0.9}}>
              Totem interativo único onde a imaginação das crianças ganha vida. Fale o que quer desenhar e receba uma arte exclusiva estilo Bobbie Goods para colorir.
            </p>
            <div className="animate-up">
              <a href={whatsappLink} target="_blank" className="btn btn-primary">
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </header>

      <section id="servicos" className="section">
        <div className="container">
          <div style={{ marginBottom: "5rem" }}>
            <span className="mono-text" style={{ color: "var(--accent)" }}>01 / SERVIÇOS</span>
            <h2 className="drama-text" style={{ fontSize: "4rem", marginTop: "1rem" }}>A Magia para seu Evento.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2.5rem" }}>
            <div className="glass-card animate-up">
              <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>🎈</div>
              <h3>Locação para Eventos</h3>
              <p>O ponto alto de qualquer festa infantil. Uma atração interativa que mantém as crianças engajadas e criativas.</p>
            </div>
            <div className="glass-card animate-up">
              <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>🏪</div>
              <h3>Locações Fixas</h3>
              <p>Ideal para shoppings, clínicas e espaços recreativos que buscam oferecer uma experiência tecnológica de valor.</p>
            </div>
            <div className="glass-card animate-up">
              <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>🖌️</div>
              <h3>Plotagem com a Marca</h3>
              <p>Personalize 100% do totem com as cores e logo da sua marca para ativações de marketing memoráveis.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="diferenciais" className="section section-dark">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="animate-up" style={{ fontSize: "1.2rem", opacity: 0.6, marginBottom: "2rem" }}>Um produto inovador e sem concorrentes.</p>
          <h2 className="drama-text animate-up" style={{ fontSize: "5rem" }}>
            Onde a <span style={{ color: "var(--primary)" }}>imaginação</span> cria vida.
          </h2>
        </div>
      </section>

      <section id="sobre" className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "5rem", alignItems: "center" }}>
            <div className="animate-up">
              <span className="mono-text" style={{ color: "var(--accent)" }}>02 / PRODUTO</span>
              <h2 className="drama-text" style={{ fontSize: "4rem", marginTop: "1rem", lineHeight: 1 }}>Experiência Bobbie Goods.</h2>
              <p style={{ marginTop: "2.5rem", fontSize: "1.1rem" }}>
                Nossa IA foi treinada para converter descrições de voz em traços limpos e fofos, seguindo a estética Bobbie Goods que é febre mundial.
              </p>
              <p style={{ marginTop: "1.5rem" }}>
                Mais do que apenas um desenho, entregamos um momento de conexão entre a tecnologia e a arte manual do colorir.
              </p>
            </div>
            <div className="animate-up">
              <div className="glass-card" style={{ padding: "0", overflow: "hidden", height: "550px" }}>
                <img src="https://images.unsplash.com/photo-1616802099190-5a4485319df6?auto=format&fit=crop&q=80&w=1000" alt="Bobbie Goods Style" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="section" style={{ background: "var(--bg)" }}>
        <div className="container">
          <div className="glass-card animate-up" style={{ textAlign: "center", background: "white" }}>
            <h2 className="drama-text" style={{ fontSize: "4.5rem", marginBottom: "1rem" }}>Pronto para levar a Go Poppy?</h2>
            <p style={{ fontSize: "1.3rem", marginBottom: "3rem", maxWidth: "700px", margin: "0 auto 3.5rem" }}>
              Garanta exclusividade no seu próximo evento ou instalação. Atendemos todo o Brasil com montagem rápida.
            </p>
            <a href={whatsappLink} target="_blank" className="btn btn-primary" style={{ fontSize: "1.2rem", padding: "1.5rem 5rem" }}>
              Falar com o Lepanto
            </a>
          </div>
        </div>
      </section>

      <footer className="section" style={{ background: "var(--dark)", color: "white", padding: "80px 0 20px" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "3rem", marginBottom: "5rem" }}>
            <div>
              <div className="logo" style={{ color: "white" }}>GO POPPY</div>
              <p style={{ color: "rgba(255,255,255,0.4)", maxWidth: "300px", marginTop: "1rem" }}>
                Inovação e diversão em cada traço. O futuro do entretenimento infantil.
              </p>
            </div>
            <div>
              <h4 className="mono-text" style={{ marginBottom: "1.5rem" }}>Contato</h4>
              <p style={{ color: "rgba(255,255,255,0.6)" }}>15 99805-0051</p>
              <p style={{ color: "rgba(255,255,255,0.6)" }}>lepantop@gmail.com</p>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem", textAlign: "center", fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}>
            <p>&copy; {new Date().getFullYear()} Go Poppy. Photos by <a href="https://unsplash.com" target="_blank" style={{ color: "white" }}>Unsplash</a> | Created by <a href="https://rapisite.com.br" target="_blank" style={{ color: "white" }}>RapiSite</a></p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .animate-up { opacity: 0; transform: translateY(30px); transition: all 0.8s ease; }
        .animate-up.active { opacity: 1; transform: translateY(0); }
      `}</style>
    </>
  );
}
