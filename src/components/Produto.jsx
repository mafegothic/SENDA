function Produto({ nome, preco, tradicao, imagem }) {
  return (
    <div>
      <img src={imagem} alt={nome} />

      <h3>{nome}</h3>
      <span>{tradicao}</span>
      <p>{preco}</p>
    </div>
  )
}

export default Produto