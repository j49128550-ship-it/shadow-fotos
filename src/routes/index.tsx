
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

const fotos = [
  { id: 1, nome: 'Foto Shadow 01', preco: 5, imagem: '/foto1.jpg' },
  { id: 2, nome: 'Foto Shadow 02', preco: 5, imagem: '/foto2.jpg' },
  { id: 3, nome: 'Foto Shadow 03', preco: 5, imagem: '/foto3.jpg' },
  { id: 4, nome: 'Foto Shadow 04', preco: 5, imagem: '/foto4.jpg' },
]

function Home() {
  const [selecionada, setSelecionada] = useState<number | null>(null)

  const foto = fotos.find((item) => item.id === selecionada)

  return (
    <main style={{
      minHeight: '100vh',
      background: '#090711',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      padding: '25px 16px'
    }}>
      <header style={{ textAlign: 'center', padding: '30px 0' }}>
        <h1 style={{
          color: '#a855f7',
          fontSize: '38px',
          letterSpacing: '3px'
        }}>
          SHADOW FOTOS
        </h1>
        <p style={{ color: '#c4b5fd' }}>
          Sua galeria digital!
        </p>
      </header>

      <section style={{
        background: '#171124',
        padding: '22px',
        borderRadius: '18px',
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        <h2>Bem-vindo à Shadow Fotos</h2>
        <p style={{ color: '#c4b5fd' }}>
          Escolha suas fotos favoritas e aproveite!
        </p>
      </section>

      <h2 style={{ color: '#c084fc' }}>Nossa galeria</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '14px'
      }}>
        {fotos.map((item) => (
          <article key={item.id} style={{
            background: '#191426',
            border: '1px solid #6333a0',
            borderRadius: '14px',
            padding: '10px'
          }}>
            <img
              src={item.imagem}
              alt={item.nome}
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                objectFit: 'cover',
                borderRadius: '10px'
              }}
            />
            <h3>{item.nome}</h3>
            <p style={{ color: '#c084fc' }}>
              R$ {item.preco.toFixed(2).replace('.', ',')}
            </p>
            <button
              onClick={() => setSelecionada(item.id)}
              style={{
                width: '100%',
                padding: '12px',
                background: '#9333ea',
                color: 'white',
                border: 'none',
                borderRadius: '9px',
                fontWeight: 'bold'
              }}
            >
              Comprar foto
            </button>
          </article>
        ))}
      </div>

      {foto && (
        <section style={{
          background: '#211633',
          border: '1px solid #9333ea',
          borderRadius: '15px',
          padding: '20px',
          marginTop: '25px',
          textAlign: 'center'
        }}>
          <h2>Você escolheu:</h2>
          <h3>{foto.nome}</h3>
          <p>Valor: R$ {foto.preco.toFixed(2).replace('.', ',')}</p>
          <p style={{ color: '#fbbf24' }}>
            Pagamento Pix em configuração.
          </p>
          <button
            onClick={() => setSelecionada(null)}
            style={{
              padding: '12px 20px',
              background: '#9333ea',
              color: 'white',
              border: 'none',
              borderRadius: '9px'
            }}
          >
            Voltar à galeria
          </button>
        </section>
      )}

      <footer style={{
        textAlign: 'center',
        marginTop: '50px',
        color: '#a78bfa'
      }}>
        © 2026 Shadow Fotos
      </footer>
    </main>
  )
}
