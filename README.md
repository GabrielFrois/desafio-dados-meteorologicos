# Análise de Dados Meteorológicos

Este projeto é uma solução para o exercício prático da disciplina de Técnicas de Programação II, do 3º Semestre do curso de Desenvolvimento de Software Multiplataforma da Fatec Jacareí.  

O objetivo é ler e processar dados de uma planilha Excel (.xlsx) contendo registros meteorológicos.
O script realiza diversas análises, como identificar os dias com temperaturas mais altas, calcular médias de temperatura, umidade, velocidade do vento e encontrar os dias de maior pressão atmosférica.

---

## Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias:

- **TypeScript:** Um superset do JavaScript que adiciona tipagem estática.
- **Node.js:** Ambiente de execução para o JavaScript/TypeScript no servidor.
- **xlsx:** Biblioteca para ler e manipular arquivos de planilhas (Excel).
- **ts-node:** Permite executar arquivos TypeScript diretamente no Node.js sem a necessidade de compilação prévia.

## Funcionalidades
- **Leitura e Modelagem:** Lê os dados do arquivo .xlsx e os converte para uma lista de objetos da classe `Meteo`.
- **Top 5 Temperaturas:** Identifica e exibe os 5 registros com as temperaturas mais altas.
- **Média de Temperatura:** Calcula a média de todas as temperaturas registradas.
- **Média de Vento:** Calcula a média geral da velocidade do vento.
- **Top 3 Pressão Atmosférica:** Identifica e exibe os 3 registros com as maiores medições de pressão atmosférica.
- **Média de Umidade:** Calcula a média geral do percentual de umidade do ar.

## Execução

### 1. Clone o repositório:
```Bash
git clone https://github.com/GabrielFrois/desafio-dados-meteorologicos.git
```

### 2. Acesse a pasta do projeto:
```Bash
cd desafio-dados-meteorologicos
```

### 3. Instale as dependências:
```Bash
npm install
```

### 4. Prepare o arquivo de dados:
- Certifique-se de que o arquivo `Desafio 3DSM - Dados meteorológicos.xlsx` esteja presente na raiz do projeto.

### 5. Execute o script:
```Bash
npm run start
```

### O resultado da análise será exibido diretamente no seu terminal.
