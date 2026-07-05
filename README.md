# ⚙️ MPred-IA (Front-end)

## Descrição do Projeto
O **MPred-IA** é uma Single Page Application (SPA) desenvolvida em React para a governança e o gerenciamento preditivo de ativos industriais. O objetivo da aplicação é fornecer uma interface clara e responsiva para que gestores de manutenção possam monitorar a saúde de máquinas rotativas e estáticas, visualizando status operacionais e indicadores críticos (como temperatura de mancais) em tempo real, facilitando a tomada de decisão rápida e evitando paradas não planejadas.

## Estrutura e Componentização
O projeto foi estruturado com foco na reutilização de código e separação de responsabilidades, utilizando os seguintes componentes principais:
* **Header:** Barra de navegação global que identifica a rota atual.
* **AssetCard:** Componente de exibição de dados resumidos na listagem de equipamentos.
* **CustomButton:** Botão padronizado para ações de navegação e interação.
* **FeedbackAlert:** Sistema de alertas visuais para informar o usuário sobre carregamentos, sucessos ou erros (ex: falha de comunicação ou base de dados vazia).

## Tecnologias Utilizadas
* React (Vite)
* React Router DOM (Navegação SPA e Hooks: `useNavigate`, `useParams`, `useLocation`)
* JavaScript / CSS Inline
* Leitura de dados simulada via arquivo JSON local.

## Instruções de Instalação e Execução

Siga as etapas abaixo para configurar o ambiente local e rodar a aplicação na sua máquina:

1. **Pré-requisitos:** Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2. **Clone o repositório:**
   ```bash
   git clone [https://github.com/AndreElisei/mpred-ia2.git](https://github.com/AndreElisei/mpred-ia2.git)