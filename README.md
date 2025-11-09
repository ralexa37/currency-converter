# Currency Converter

Este é um programa simples de conversão de moedas que utiliza a API pública [exchangerate.host](https://exchangerate.host/) para obter taxas de câmbio em tempo real.

## Funcionalidades

- Converte valores entre diferentes moedas.
- Utiliza a biblioteca `axios` para realizar requisições HTTP.
- Exibe os resultados formatados no console com a ajuda da biblioteca `chalk`.

## Estrutura do Projeto

```
currency-converter/
├── package.json
├── src/
│   ├── api.js
│   ├── converter.js
│   └── index.js
```

- **`src/index.js`**: Gerencia a interação com o usuário no terminal.
- **`src/converter.js`**: Contém a lógica de conversão de moedas.
- **`src/api.js`**: Realiza chamadas à API para obter as taxas de câmbio.

## Pré-requisitos

- Node.js instalado em sua máquina.
- Dependências do projeto instaladas (`axios` e `chalk`).

## Instalação

1. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```
2. Navegue até o diretório do projeto:
   ```bash
   cd currency-converter
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

## Uso

1. Execute o programa:
   ```bash
   npm run start
   ```
2. Insira os dados solicitados:
   - Valor a ser convertido.
   - Moeda de origem (exemplo: `USD`).
   - Moeda de destino (exemplo: `BRL`).

3. O programa exibirá o resultado da conversão no console.

## Exemplo de Execução

```bash
Valor: 100
Moeda de origem (ex: USD): USD
Moeda de destino (ex: BRL): BRL
100 USD = 500.00 BRL
```

## Dependências

- [axios](https://www.npmjs.com/package/axios): Para realizar requisições HTTP.
- [chalk](https://www.npmjs.com/package/chalk): Para estilizar a saída no console.

## Licença

Este projeto está licenciado sob a licença MIT.

## Como instalar o Node.js

Para executar este programa, é necessário ter o Node.js instalado em sua máquina. Siga os passos abaixo para instalar:

1. **Acesse o site oficial do Node.js**  
   Abra o navegador e vá para [https://nodejs.org/](https://nodejs.org/).

2. **Baixe o instalador**  
   - Na página inicial, você verá duas versões disponíveis:
     - **LTS (Long Term Support)**: Recomendado para a maioria dos usuários.
     - **Current**: Versão mais recente com os recursos mais novos.
   - Clique no botão **LTS** para baixar a versão estável.

3. **Instale o Node.js**  
   - Após o download, abra o instalador.
   - Siga as instruções na tela (clique em "Next" e aceite os termos de uso).
   - Certifique-se de que a opção **"Add to PATH"** está marcada durante a instalação.

4. **Verifique a instalação**  
   - Após a instalação, abra o terminal (ou Prompt de Comando no Windows).
   - Digite o seguinte comando para verificar se o Node.js foi instalado corretamente:
     ```bash
     node -v
     ```
     Esse comando exibirá a versão do Node.js instalada (exemplo: `v18.19.1`).

5. **Instale o npm (gerenciador de pacotes)**  
   O `npm` (Node Package Manager) é instalado automaticamente junto com o Node.js. Para verificar a instalação, digite:
   ```bash
   npm -v
   ```
   Esse comando exibirá a versão do `npm` instalada.