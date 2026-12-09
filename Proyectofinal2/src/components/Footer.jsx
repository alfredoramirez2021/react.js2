const Footer = () => {
  const teamMembers = [
    { id: 1, name: "Alfredo Ramirez", role: "Diseñador Principal", img: "https://i.pravatar.cc/150?img=11" },
    { id: 2, name: "Veronica Gauna", role: "Especialista en Impresión", img: "https://i.pravatar.cc/150?img=5" },
    { id: 3, name: "Agustin Ramirez", role: "Atención al Cliente", img: "https://i.pravatar.cc/150?img=12" }
  ];

  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-auto">
      <div className="container">
        {/* Tarjetas de Integrantes */}
        <div className="mb-5">
          <h5 className="text-center mb-4 text-uppercase tracking-wider text-light">Nuestro Equipo</h5>
          <div className="row g-3 justify-content-center">
            {teamMembers.map(member => (
              <div key={member.id} className="col-12 col-md-4">
                <div className="card bg-secondary text-white text-center p-3 h-100 border-0">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="rounded-circle mx-auto mb-2"
                    style={{ width: '70px', height: '70px', objectFit: 'cover' }} 
                  />
                  <h6 className="mb-1">{member.name}</h6>
                  <small className="text-light-50">{member.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="bg-secondary" />

        {/* Información Corporativa */}
        <div className="row g-4 text-center text-md-start">
          <div className="col-12 col-md-4">
            <h5>Gunners Diseños</h5>
            <p className="small text-secondary">
              Transformamos ideas en identidad. Soluciones gráficas y papelería personalizada de calidad.
            </p>
          </div>
          <div className="col-12 col-md-4">
            <h5>Contacto & Sedes</h5>
            <p className="small text-secondary mb-1">📍 Sede Central: Buenos Aires, Argentina</p>
            <p className="small text-secondary mb-1">📧 contacto@gunnersdisenos.com</p>
            <p className="small text-secondary">📞 +54 11 1234-5678</p>
          </div>
          <div className="col-12 col-md-4">
            <h5>Información Legal</h5>
            <p className="small text-secondary mb-1">Políticas de Privacidad</p>
            <p className="small text-secondary mb-1">Propiedad Intelectual</p>
            <p className="small text-secondary">© 2026 Gunners Diseños - Todos los derechos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;