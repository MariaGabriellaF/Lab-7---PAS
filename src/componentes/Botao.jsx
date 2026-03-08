import './Botao.css';
export function Botao({ texto, aoClicar }) {
  return (
    <button onClick={aoClicar} className="botao-estilizado">
      {texto}
    </button>
  );
}