# 📝 To-Do List

🇧🇷 [Português](#-to-do-list-pt) | 🇺🇸 [English](#-to-do-list-en)

---

<a id="-to-do-list-pt"></a>

## 🇧🇷 To-Do List (Português)

Uma lista de tarefas simples e organizada, construída com **React** e **Tailwind CSS**.

Este é o meu **primeiro projeto em React**, criado para praticar conceitos como componentes, Context API, gerenciamento de estado, renderização condicional e portals.

### 🌐 Acesse online

🔗 **Site:** https://to-do-list-react-project.onrender.com

### 🚀 Como iniciar

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/seu-username/nome-do-seu-repositorio.git
cd nome-do-seu-repositorio
npm install
```

Rode o servidor de desenvolvimento:

```bash
npm run dev
```

O app estará disponível em `http://localhost:5173` (ou na porta indicada no terminal).

### 🛠️ Tecnologias usadas

- **[React](https://react.dev/)** — biblioteca de UI, usada com componentes funcionais, hooks (`useState`, `useContext`, `useEffect`, `useRef`) e Context API para gerenciamento de estado global.
- **[Vite](https://vitejs.dev/)** — build tool e servidor de desenvolvimento.
- **[Tailwind CSS](https://tailwindcss.com/)** — framework CSS utility-first usado na estilização.
- **React Portals** (`createPortal`) — usado para renderizar o modal de confirmação fora da árvore principal de componentes.

### 📋 Como os to-dos são organizados

Cada to-do passa por um **status**, que representa seu andamento, e tem uma **dificuldade**, que representa sua prioridade/complexidade. Juntos, eles facilitam acompanhar o que precisa ser feito e em qual ordem.

#### Status

| Status           | Significado                                            |
| ---------------- | ------------------------------------------------------ |
| 🆕 **Created**   | O to-do acabou de ser criado e ainda não foi iniciado. |
| 🔄 **On Going**  | O to-do está em andamento no momento.                  |
| ✅ **Completed** | O to-do foi concluído com sucesso.                     |
| ❌ **Failed**    | O to-do não foi concluído / não deu certo.             |

Os to-dos são exibidos em colunas separadas de acordo com o status atual, facilitando visualizar o progresso geral rapidamente.

#### Dificuldade

| Dificuldade      | Uso sugerido                            |
| ---------------- | --------------------------------------- |
| 🟢 **Easy**      | Tarefas rápidas e simples.              |
| 🟠 **Medium**    | Tarefas que exigem um esforço moderado. |
| 🔴 **Difficult** | Tarefas complexas ou demoradas.         |

Cada to-do tem uma cor de acordo com sua dificuldade (via borda colorida), e a lista pode ser ordenada por **Newest**, **Oldest**, **Easy → Difficult** ou **Difficult → Easy**, permitindo priorizar as tarefas do jeito que funcionar melhor para você.

### ✨ Funcionalidades

- Adicionar novos to-dos com um nome e um nível de dificuldade.
- Mover to-dos entre status (Start, Done, Fail).
- Ordenar to-dos por ordem de criação ou por dificuldade.
- Remover to-dos, com um modal de confirmação para evitar exclusões acidentais.

### 📌 Sobre este projeto

Este projeto foi construído como um exercício de aprendizado enquanto eu estudava React. Não tem a intenção de ser um app perfeito, mas sim uma forma de praticar a construção de algo real do zero. Feedbacks e sugestões são sempre bem-vindos!

---

<a id="-to-do-list-en"></a>

## 🇺🇸 To-Do List (English)

A simple and organized to-do list app built with **React** and **Tailwind CSS**.

This is my **first React project**, built to practice core concepts like components, Context API, state management, conditional rendering, and portals.

### 🌐 Live demo 

🔗 **Website:** https://to-do-list-react-project.onrender.com

### 🚀 Getting Started

Clone the repository and install the dependencies:

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
```

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

### 🛠️ Technologies Used

- **[React](https://react.dev/)** — UI library, used with functional components, hooks (`useState`, `useContext`, `useEffect`, `useRef`), and the Context API for global state management.
- **[Vite](https://vitejs.dev/)** — build tool and dev server.
- **[Tailwind CSS](https://tailwindcss.com/)** — utility-first CSS framework used for styling.
- **React Portals** (`createPortal`) — used to render the confirmation modal outside the main component tree.

### 📋 How the To-Dos Are Organized

Every to-do goes through a **status**, which represents its progress, and has a **difficulty**, which represents its priority/complexity. Together, they make it easy to track what needs to be done and in what order.

#### Status

| Status           | Meaning                                               |
| ---------------- | ----------------------------------------------------- |
| 🆕 **Created**   | The to-do was just added and hasn't been started yet. |
| 🔄 **On Going**  | The to-do is currently in progress.                   |
| ✅ **Completed** | The to-do has been finished successfully.             |
| ❌ **Failed**    | The to-do wasn't completed / didn't work out.         |

To-dos are displayed in separate columns based on their current status, making it easy to see the overall progress at a glance.

#### Difficulty

| Difficulty       | Suggested use                                |
| ---------------- | -------------------------------------------- |
| 🟢 **Easy**      | Quick, simple tasks.                         |
| 🟠 **Medium**    | Tasks that take a moderate amount of effort. |
| 🔴 **Difficult** | Complex or time-consuming tasks.             |

Each to-do is color-coded by difficulty (via a colored border), and the list can be sorted by **Newest**, **Oldest**, **Easy → Difficult**, or **Difficult → Easy**, so you can prioritize your tasks however works best for you.

### ✨ Features

- Add new to-dos with a name and a difficulty level.
- Move to-dos between statuses (Start, Done, Fail).
- Sort to-dos by creation order or by difficulty.
- Remove to-dos, with a confirmation modal to prevent accidental deletions.

### 📌 About This Project

This project was built as a learning exercise while studying React. It's not meant to be a perfect, but rather a way to practice building something real from scratch. Feedback and suggestions are always welcome!
