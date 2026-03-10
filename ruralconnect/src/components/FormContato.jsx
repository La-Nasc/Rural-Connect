import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Validação do formulário
const schema = yup.object({
  nome: yup
    .string()
    .required('O nome é obrigatório.')
    .matches(/^\S+\s+\S+/, 'Digite nome e sobrenome.'),
  email: yup
    .string()
    .required('O e-mail é obrigatório.')
    .email('Digite um e-mail válido.'),
  mensagem: yup
    .string()
    .required('A mensagem é obrigatória.')
    .min(30, 'A mensagem deve ter pelo menos 30 caracteres.')
    .max(500, 'A mensagem deve ter no máximo 500 caracteres.')
});

export default function FormContato() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const [sucesso, setSucesso] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    const elementos = document.querySelectorAll('.revela');
    elementos.forEach(el => el.classList.add('ativo'));
  }, []);

  const onSubmit = (data) => {
    setSucesso('');
    setErro('');

    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(() => {
        setSucesso('Mensagem enviada com sucesso! Obrigado pelo contato 💚');
        reset();
        setTimeout(() => setSucesso(''), 4000);
      })
      .catch(() => {
        setErro('Ocorreu um erro ao enviar. Tente novamente 😢');
        setTimeout(() => setErro(''), 4000);
      });
  };

  return (
    <main className="flex-grow-1 pt-5 mt-4 mb-5">
      <div className="container">
        <h2 className="text-center mb-4 revela">Fale Conosco</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="col-lg-6 mx-auto revela" noValidate>
          <div className="mb-3">
            <label htmlFor="nome" className="form-label">Nome Completo</label>
            <input
              type="text"
              id="nome"
              className={`form-control ${errors.nome ? 'is-invalid' : ''}`}
              {...register('nome')}
            />
            <div className="invalid-feedback">{errors.nome?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">E-mail</label>
            <input
              type="email"
              id="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              {...register('email')}
            />
            <div className="invalid-feedback">{errors.email?.message}</div>
          </div>

          <div className="mb-3">
            <label htmlFor="mensagem" className="form-label">Descrição da Mensagem</label>
            <textarea
              id="mensagem"
              rows="5"
              className={`form-control ${errors.mensagem ? 'is-invalid' : ''}`}
              {...register('mensagem')}
            ></textarea>
            <div className="invalid-feedback">{errors.mensagem?.message}</div>
          </div>

          <button className="btn btn-sucesso w-100" type="submit">
            Enviar <i className="bi bi-send ms-2"></i>
          </button>

          {/* 🔹 Mensagens de feedback visual */}
          {sucesso && <p className="msg-sucesso">{sucesso}</p>}
          {erro && <p className="msg-erro">{erro}</p>}
        </form>
      </div>
    </main>
  );
}

