# D'gusta App (React Native / Expo)

Projeto mobile desenvolvido em React Native com Expo seguindo o padrão visual das telas do D'gusta, com estrutura de pastas, componentes, telas, funções e variáveis totalmente em português.

## Estrutura do Projeto

- `App.js`: Ponto de entrada e controle de navegação entre abas e telas modais.
- `src/tema/cores.js`: Paleta de cores oficial do aplicativo.
- `src/dados/dadosSimulados.js`: Dados simulados de favoritos, pratos, restaurantes, dias e horários disponíveis.
- `src/componentes/`:
  - `Cabecalho.js`
  - `CabecalhoAutenticacao.js`
  - `BarraBusca.js`
  - `BarraAbasFlutuante.js`
- `src/telas/`:
  - `TelaInicio.js`
  - `TelaPratos.js`
  - `TelaRestaurantes.js`
  - `TelaDetalhes.js`
  - `TelaLogin.js`
  - `TelaCadastro.js`
  - `TelaEsqueciSenha.js`
  - `TelaPerfil.js`

## Como rodar

1. Extraia o arquivo `.zip` e entre na pasta:
   ```bash
   cd dgusta-app
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor Expo:
   ```bash
   npx expo start
   ```

4. Escaneie o QR Code com o aplicativo **Expo Go** no Android ou iOS.
