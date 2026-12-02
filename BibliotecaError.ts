export default abstract class BibliotecaError extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = new.target.name;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
