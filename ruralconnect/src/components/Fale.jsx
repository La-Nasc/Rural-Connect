import React from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Corrige ícone padrão do Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function Fale() {
  // Lista de locais (exemplos)
  const locais = [
    { nome: 'São Paulo', coords: [-23.55052, -46.633308] },
    { nome: 'Belo Horizonte', coords: [-19.9167, -43.9345] },
    { nome: 'Curitiba', coords: [-25.4284, -49.2733] },
    { nome: 'Porto Alegre', coords: [-30.0346, -51.2177] },
    { nome: 'Recife', coords: [-8.0539, -34.8810] },
  ];

  return (
    <section id="contato" className="py-5 text-center revela">
      <div className="container">
        {/* Título grande */}
        <h2 className="mb-4 display-5">Pronto para transformar sua produção?</h2>
        
        {/* Mapa + legenda */}
        <div className="row align-items-center">
          <div className="col-md-8 mb-3 mb-md-0">
            <MapContainer
              center={[-15.7801, -47.9292]} // Centro aproximado do Brasil
              zoom={4}
              style={{ height: '400px', width: '100%', borderRadius: '12px' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {/* Adiciona vários markers */}
              {locais.map((local, index) => (
                <Marker key={index} position={local.coords}>
                  <Popup>{local.nome}</Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
          <div className="col-md-4 text-md-start">
            <h5 className="mb-3">Explore onde o Rural Connect está revolucionando o campo!</h5>
            <p>
              Descubra as regiões que já contam com nossas soluções agrícolas e veja como você também pode 
              transformar sua produção com tecnologia e inovação.
            </p>
          </div>
        </div>

        {/* Botão Fale Conosco embaixo */}
        <div className="mt-4">
          <Link to="/Contact" className="btn btn-sucesso btn-lg">
            Fale Conosco <i className="bi bi-envelope-fill ms-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Fale;
