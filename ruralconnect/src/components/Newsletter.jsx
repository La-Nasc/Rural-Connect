import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  email: yup
    .string()
    .email('Digite um e-mail válido.')
    .required('O e-mail é obrigatório.')
});

export default function Newsletter() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  // Estados de feedback
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState(false);

  const onSubmit = (data) => {
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(() => {
        setSucesso(true);
        setErro(false);
        reset();

        // Oculta a mensagem após 4s
        setTimeout(() => setSucesso(false), 4000);
      })
      .catch(() => {
        setErro(true);
        setSucesso(false);

        // Oculta a mensagem após 4s
        setTimeout(() => setErro(false), 4000);
      });
  };

  return (
    <section id="newsletter" className="newsletter-section">
      <div className="container">
        <h4 className="newsletter-title">Receba Novidades</h4>
        <p className="newsletter-text">
          Inscreva-se para receber atualizações sobre nossos drones e soluções agrícolas.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <input
            type="email"
            placeholder="Seu e-mail"
            className={`newsletter-input ${errors.email ? 'is-invalid' : ''}`}
            {...register('email')}
          />
          <button type="submit" className="newsletter-btn">
            Inscrever-se
          </button>
        </form>

      
        {errors.email && <p className="msg-erro">{errors.email.message}</p>}
        {sucesso && <p className="msg-sucesso">Inscrição realizada com sucesso!</p>}
        {erro && <p className="msg-erro">Erro ao enviar inscrição. Tente novamente.</p>}
      </div>
    </section>
  );
}
