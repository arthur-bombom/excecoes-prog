import Leitor from "./Leitor";

export default interface CanalNotificacao {
    enviar(mensagem: string, leitor: Leitor): void;
}
