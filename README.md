# Sorteador de Números 🔢

![Badge em Desenvolvimento](http://img.shields.io/static/v1?label=STATUS&message=CONCLUIDO&color=GREEN&style=for-the-badge)

Uma aplicação web moderna e responsiva para sortear números aleatórios dentro de um intervalo personalizado. Desenvolvido com foco em design ("Dark Mode") e experiência do usuário.

## 📱 Telas do Projeto

### Tela Inicial
![Tela Inicial](./assets/screenshots/preview-1.png)

### Resultado do Sorteio
![Resultado](./assets/screenshots/preview-2.png)

## 🚀 Funcionalidades

- **Definição de Intervalo**: Escolha o número mínimo e máximo (Do... Até).
- **Quantidade Personalizada**: Defina quantos números deseja sortear de uma vez.
- **Números Únicos**: Opção "Não repetir número" para garantir sorteios sem duplicatas.
- **Animação**: Efeito visual de "pop-in" ao revelar os números.
- **Validações**:
  - Impede campos vazios.
  - O número mínimo não pode ser maior que o máximo.
  - Verifica se a quantidade solicitada cabe no intervalo (quando "sem repetição" está ativo).
- **Botão Reiniciar**: Limpa os campos e prepara um novo sorteio.

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica.
- **CSS3**: Estilização avançada com Flexbox, Grid, Animações e Variáveis CSS.
- **JavaScript**: Lógica de sorteio, manipulação do DOM e validações.

## 📂 Estrutura do Projeto

```
/
├── index.html        # Estrutura principal
├── style.css         # Estilos e tema dark
├── app.js            # Lógica da aplicação
└── assets/           # Imagens e recursos
    ├── img/          # Grafismos
    └── screenshots/  # Prints para documentação
```

## 🔧 Como rodar o projeto

1. Baixe os arquivos do projeto.
2. Abra o arquivo `index.html` em seu navegador de preferência.
3. Aproveite!

---
Desenvolvido como parte do desafio de formação Fullstack.
