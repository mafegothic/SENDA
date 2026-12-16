
import { useState, useEffect } from 'react'
import Produto from './Produto'

function ProdutosDestaque() {
  const [produtos, setProdutos] = useState([])
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todas')

  useEffect(() => {
   fetch('https://raw.githubusercontent.com/mafegothic/SENDA_DADOS/main/produtos.json')
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error('Erro ao buscar produtos')
        }
        return resposta.json()
      })
      .then(dados => setProdutos(dados))
      .catch(erro => console.error(erro))
  }, [])

  const curiosidades = {
    Cristianismo: {
      titulo: 'Você sabia?',
      texto: 'O cristianismo reúne diversas tradições e denominações. A Bíblia é seu principal conjunto de textos sagrados, e seus ensinamentos têm como referência a vida e as mensagens de Jesus Cristo.'
    },

    Budismo: {
      titulo: 'Um pouco de história',
      texto: 'O budismo surgiu na antiga Índia e tem como referência os ensinamentos de Siddhartha Gautama, conhecido como Buda. Entre seus temas centrais estão a compreensão do sofrimento, a compaixão e o caminho para a libertação.'
    },

    Hinduísmo: {
      titulo: 'Uma tradição milenar',
      texto: 'O hinduísmo reúne diferentes correntes filosóficas e religiosas originadas no subcontinente indiano. Possui uma grande diversidade de textos, celebrações, práticas e formas de compreender o sagrado.'
    }
  }

  const produtosFiltrados = produtos.filter(produto => {
    const correspondeBusca = produto.nome
      .toLowerCase()
      .includes(busca.toLowerCase())

    const correspondeCategoria =
      categoria === 'Todas' || produto.tradicao === categoria

    return correspondeBusca && correspondeCategoria
  })

  return (
    <section id="produtos" className="produtos">

      <h2>Explore nossa coleção</h2>

      <p className="subtitulo-produtos">
        Conheça produtos e descubra diferentes tradições espirituais.
      </p>

      <div className="filtros-produtos">

        <div className="campo-pesquisa">
          <span>⌕</span>

          <input
            type="text"
            placeholder="O que você está procurando?"
            value={busca}
            onChange={e => setBusca(e.target.value)}
          />
        </div>

        <select
          className="filtro-tradicao"
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
        >
          <option value="Todas">Todas as tradições</option>
          <option value="Cristianismo">Cristianismo</option>
          <option value="Budismo">Budismo</option>
          <option value="Hinduísmo">Hinduísmo</option>
        </select>

      </div>

      <div className="curiosidade">

        {categoria === 'Todas' ? (
          <>
            <span className="etiqueta-curiosidade">
              CONHECIMENTO E DIVERSIDADE
            </span>

            <h3>Existem muitos caminhos para conhecer o sagrado.</h3>

            <p>
              Cada tradição possui histórias, símbolos, ensinamentos
              e práticas próprias. Explore nossa coleção e descubra
              um pouco mais sobre essa diversidade cultural e espiritual.
            </p>
          </>
        ) : (
          <>
            <span className="etiqueta-curiosidade">
              CURIOSIDADE SOBRE {categoria.toUpperCase()}
            </span>

            <h3>{curiosidades[categoria].titulo}</h3>

            <p>{curiosidades[categoria].texto}</p>
          </>
        )}

      </div>

      <div className="lista-produtos">

        {produtosFiltrados.map(produto => (
          <Produto
            key={produto.id}
            nome={produto.nome}
            preco={`R$ ${Number(produto.preco).toFixed(2).replace('.', ',')}`}
            tradicao={produto.tradicao}
            imagem={produto.imagem}
          />
        ))}

      </div>

      {produtosFiltrados.length === 0 && (
        <p className="mensagem-vazia">
          Não encontramos produtos com esses critérios.
        </p>
      )}

    </section>
  )
}

export default ProdutosDestaque
