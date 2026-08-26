export default interface Usuario{
    id?: number;
    nome: string; 
    usuario: string; //email
    senha: string;
    foto?: string;
    dataNascimento: string; // Formato: YYYY-MM-DD
}