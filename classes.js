class Heroi{
    constructor(nome, idade , tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
// fiz um teste no final para checar com todos os dados!    
    atacar(){
        let ataque;

        switch (this.tipo){
            case "mago":
                ataque = "magia"
                break;
            case "guerreiro":
                ataque = "espada"
                break;
            case "monge":
                ataque = "artes marciais"
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "ataque desconhecido";
                break;
        }
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
//console.log(`O ${this.tipo} conhecido como ${this.nome} atacou usando ${ataque} e sua idade é ${this.idade}`);
    }
}

const heroi1 = new Heroi('Dumbledore', 300, 'mago');
const heroi2 = new Heroi('Conon', 25, 'guerreiro');
const heroi3 = new Heroi('Buda', 80, 'monge');
const heroi4 = new Heroi('jack shan', 30, 'ninja');

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();