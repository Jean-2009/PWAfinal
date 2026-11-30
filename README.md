# 🐞 Insetário PWA

Aplicação Web Progressiva (PWA) desenvolvida para catalogação de insetos em campo, com suporte a funcionamento offline, instalação no dispositivo e uso de recursos nativos do navegador.

## 🚀 Funcionalidades

- **Catálogo e Favoritos:** Visualização de espécies registradas (`index.html`), informações sobre o projeto (`sobre.html`) e gerenciamento de favoritos (`favoritos.html`).
- **Novo Registro (`novo.html`):** Cadastro de novos insetos com captura de foto pela câmera, geolocalização via GPS e notificações.
- **Funcionamento Offline & Instalável:** Configurado com `manifest.webmanifest`, ícones dedicados (`192x192` e `512x512`) e Service Worker (`sw.js`) para cache de arquivos estáticos.

## 🛠️ Tecnologias Utilizadas

- HTML5, CSS3 e JavaScript (Vanilla)
- Web App Manifest & Service Workers (Cache API)
- APIs Web: MediaDevices (Câmera), Geolocation (GPS) e Notifications

## 📁 Estrutura do Projeto

├── css/
│   └── style.css
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
├── js/
│   ├── app.js
│   └── novo.js
├── favoritos.html
├── index.html
├── manifest.webmanifest
├── novo.html
├── sobre.html
├── sw.js
└── README.md

## 👥 Autores

- **Jean Lucas** — Estrutura base do PWA, manifesto, ícones, catálogo e Service Worker.
- **Sergio Horta** — Tela de novo registro (`novo.html`) e integração com câmera, GPS e notificações.