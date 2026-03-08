import { Botao } from "./Botao";
import { CaixaDeTexto } from "./CaixaDeTexto";
import { Senha } from "./Senha";
import './Formulario.css';

export function Formulario() {
  const handleEnviar = () => {
    alert("Dados enviados!"); 
  };

  const handleCancelar = () => {
    alert("Envio cancelado!"); 
  };

  return (
    <div className="container-formulario">
      <h2>Cadastro</h2>
      
      <CaixaDeTexto dica="Nome" /> 
      <CaixaDeTexto dica="Sobrenome" /> 
      <CaixaDeTexto dica="E-mail" /> 
      
      <Senha /> 

      <div className="botoes-grupo">
        <Botao texto="Enviar" aoClicar={handleEnviar} /> 
        <Botao texto="Cancelar" aoClicar={handleCancelar} /> 
      </div>
    </div>
  );
}