import './CaixaDeTexto.css';
export function CaixaDeTexto({ dica }) {
  return (
    <input type="text" placeholder={dica} className="input-texto" />
  );
}