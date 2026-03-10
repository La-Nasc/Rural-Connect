import React from 'react';

function QuemSomos() {
  return (
    <section id="quem-somos" className="py-5">
      <div className="container text-center">
        <h2 className="titulo-secao mb-4 revela">Quem Somos</h2>
        <p className="texto-secao col-lg-8 mx-auto revela">
          Somos uma equipe apaixonada por tecnologia agrícola.
          Nosso objetivo é democratizar o uso de drones para monitoramento,
          análise e tomada de decisão, fortalecendo a segurança alimentar e
          a sustentabilidade no campo.
        </p>

        <section id="siga-nos" className="py-4 text-center bg-claro revela">
          <div className="container">
            <h3 className="mb-3">Acompanhe Nosso Projeto</h3>
            
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <a
                href="https://www.instagram.com/rural.connect1?igsh=MWVjY2FkcGo0OWlibg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="d-inline-flex align-items-center btn-instagram"
              >
                <i className="bi bi-instagram me-2"></i>
                @rural.connect1
              </a>

              <a
                href="https://youtu.be/2wml9yY_tDM"
                target="_blank"
                rel="noopener noreferrer"
                className="d-inline-flex align-items-center btn-youtube"
              >
                <i className="bi bi-youtube me-2"></i>
                Conheça nosso pitch no YouTube
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}

export default QuemSomos;
