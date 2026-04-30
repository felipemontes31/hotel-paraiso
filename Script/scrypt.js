function voltar(){

    window.location.href="principal.html"
}




function cadastrareservas(){
    
    let nome = document.getElementById('nome').value;
    let telefone = Number(document.getElementById('telefone')).value;
    let Email = document.getElementById('email').value;
    let hospedes = document.getElementById('hospedes').value;
    let acomodacao = document.getElementById('acomodacao').value;
    let formpg = document.getElementById('formpg').value;
    let dtentrada = Number(document.getElementById('dtentrada')).value;
    let dtsaida = document.getElementById('dtsaida').value;
    let necessidades = document.getElementById('necessidades').value;
    let obs = document.getElementById('obs').value;

    alert ('Endereço Cadastrado com Sucesso!!!')
    
}

function cadastrarhosepdes(){
    let nome = document.getElementById('nome').value;
    let cpf = Number(document.getElementById('cpf')).value;
    let telefone = Number(document.getElementById('telefone')).value;
    let estado = document.getElementById('estado').value;
    let acompamnhantes = document.getElementById('acompanhantes').value;
    let endereco = document.getElementById('endereco').value;
    let cidade = document.getElementById('cidade').value;

    alert ('Hóspedes Cadastrados com Sucesso!!!')
}

// CPF - Correto
const cpfElement = document.getElementById('cpf');
if (cpfElement) IMask(cpfElement, { mask: '000.000.000-00' });

// CEP - Corrigido: 'mask' com m minúsculo
const cepElement = document.getElementById('cep');
if (cepElement) IMask(cepElement, { mask: '00.000-000' });

// CNPJ - Corrigido: 'mask' com m minúsculo
const cnpjElement = document.getElementById('cnpj');
if (cnpjElement) IMask(cnpjElement, { mask: '00.000.000/0000-00' });

// PREÇO - Corrigido: Usando máscara numérica para moeda
const precoElement = document.getElementById('preco');
if (precoElement) {
    IMask(precoElement, {
        mask: 'R$ num',
        blocks: {
            num: {
                mask: Number,
                thousandsSeparator: '.',
                padFractionalZeros: true,
                radix: ','
            }
        }
    });
}