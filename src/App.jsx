import { useState } from 'react';
import {
  ShoppingBag, Store, Package, Utensils, ArrowRight,
  MapPin, Clock, Menu, X, CheckCircle2, Bike
} from 'lucide-react';

const services = [
  {
    icon: ShoppingBag,
    number: '01',
    title: 'Haz tu compra',
    description: 'Dinos qué necesitas y nos encargamos de comprarlo por ti.'
  },
  {
    icon: Store,
    number: '02',
    title: 'Explora tiendas',
    description: 'Compra en comercios locales de Mataró sin tener que desplazarte.'
  },
  {
    icon: Package,
    number: '03',
    title: 'Enviar o recoger',
    description: 'Recogemos un paquete y lo llevamos hasta donde nos indiques.'
  },
  {
    icon: Utensils,
    number: '04',
    title: 'Comida y restaurantes',
    description: 'Pide en tus establecimientos favoritos y recibe tu pedido.'
  }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState('Haz tu compra');
  const [details, setDetails] = useState('');
  const [pickup, setPickup] = useState('');
  const [delivery, setDelivery] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function submitOrder(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <header className="header">
        <a className="brand" href="#">
          <span className="brand-mark">W</span>
          <span>werbox<span className="brand-light"> delivery</span></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Cómo funciona</a>
          <a href="#pedido" className="nav-cta" onClick={() => setMenuOpen(false)}>Hacer un pedido <ArrowRight size={16} /></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><span className="dot"></span> REPARTO LOCAL · MATARÓ</div>
          <h1>Tu ciudad.<br />A tu <span>puerta.</span></h1>
          <p className="hero-description">
            Compras, recados y entregas. Nosotros nos movemos por ti para que tú puedas dedicarte a lo importante.
          </p>
          <div className="hero-actions">
            <a href="#pedido" className="button button-dark">Solicitar un pedido <ArrowRight size={18} /></a>
            <a href="#servicios" className="text-link">Descubrir servicios</a>
          </div>
          <div className="hero-info">
            <span><MapPin size={16} /> Mataró y alrededores</span>
            <span><Clock size={16} /> 08:00 – 23:00</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle"></div>
          <div className="delivery-card">
            <div className="delivery-card-top"><span>WERBOX DELIVERY</span><span className="live-dot"></span></div>
            <div className="delivery-illustration"><Bike size={112} strokeWidth={1.2} /></div>
            <div className="delivery-card-bottom">
              <strong>Estamos en camino.</strong>
              <span>Tu ciudad, más cerca.</span>
            </div>
          </div>
          <div className="floating-tag"><CheckCircle2 size={17} /> Servicio local</div>
          <div className="floating-number">W.</div>
        </div>
      </section>

      <section className="services section" id="servicios">
        <div className="section-heading">
          <div>
            <div className="eyebrow">QUÉ PODEMOS HACER</div>
            <h2>Un servicio.<br />Muchas posibilidades.</h2>
          </div>
          <p>Nos adaptamos a lo que necesitas. Tú nos dices qué hacer y nosotros nos encargamos.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, number, title, description }) => (
            <article className="service-card" key={number}>
              <div className="service-top"><span>{number}</span><Icon size={25} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#pedido" onClick={() => setService(title)}>Solicitar servicio <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="how section" id="como-funciona">
        <div className="how-copy">
          <div className="eyebrow">ASÍ DE FÁCIL</div>
          <h2>Tú lo pides.<br />Nosotros lo hacemos.</h2>
          <p>Sin complicaciones. Cuéntanos qué necesitas, recibe tu presupuesto y deja el resto en nuestras manos.</p>
        </div>
        <div className="steps">
          {[
            ['01', 'Cuéntanos', 'Explícanos qué necesitas y dónde.'],
            ['02', 'Confirmamos', 'Revisamos tu solicitud y te enviamos el presupuesto.'],
            ['03', 'Lo llevamos', 'Una vez confirmado el pago, nos ponemos en marcha.']
          ].map(([n, title, desc]) => (
            <div className="step" key={n}>
              <span className="step-number">{n}</span>
              <div><h3>{title}</h3><p>{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="order-section section" id="pedido">
        <div className="order-intro">
          <div className="eyebrow">EMPEZAMOS</div>
          <h2>¿Qué necesitas<br />hoy?</h2>
          <p>Cuéntanos tu encargo. Revisaremos los detalles y te enviaremos un presupuesto antes de realizar la compra o el servicio.</p>
          <div className="order-note"><CheckCircle2 size={19} /> No realizaremos ninguna compra sin tu autorización.</div>
        </div>

        <form className="order-form" onSubmit={submitOrder}>
          {submitted ? (
            <div className="success">
              <CheckCircle2 size={48} />
              <h3>Solicitud preparada</h3>
              <p>Esta es una demostración. Todavía no hemos enviado tu solicitud. Próximamente podrás gestionar tus pedidos desde Werbox Delivery.</p>
              <button type="button" className="button button-dark" onClick={() => setSubmitted(false)}>Volver</button>
            </div>
          ) : (
            <>
              <div className="form-heading"><span>01 / TU ENCARGO</span><span>MATARÓ</span></div>
              <label>¿Qué servicio necesitas?</label>
              <select value={service} onChange={e => setService(e.target.value)}>
                {services.map(s => <option key={s.number}>{s.title}</option>)}
                <option>Otro recado</option>
              </select>

              <label>Cuéntanos qué necesitas</label>
              <textarea required value={details} onChange={e => setDetails(e.target.value)} placeholder="Describe tu compra, paquete o encargo..." rows="3" />

              <div className="form-row">
                <div><label>Lugar de recogida</label><input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Dirección o comercio" /></div>
                <div><label>Dirección de entrega</label><input required value={delivery} onChange={e => setDelivery(e.target.value)} placeholder="¿Dónde lo llevamos?" /></div>
              </div>

              <div className="form-heading second-heading"><span>02 / TUS DATOS</span></div>
              <div className="form-row">
                <div><label>Nombre</label><input required value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" /></div>
                <div><label>Teléfono</label><input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Tu teléfono" /></div>
              </div>
              <button className="button button-dark submit-button" type="submit">Continuar <ArrowRight size={18} /></button>
              <p className="form-legal">Al continuar, tus datos se utilizarían para gestionar la solicitud. Esta versión de prueba no transmite ni almacena tus datos.</p>
            </>
          )}
        </form>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">W</span><span>werbox<span className="brand-light"> delivery</span></span></a>
        <span>Todo lo que necesitas. Donde lo necesitas.</span>
        <span>© 2026 Werbox Delivery · Mataró</span>
      </footer>
    </main>
  );
}
