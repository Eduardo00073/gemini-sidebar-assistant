<div align="center">
  <h1>✨ Gemini Sidebar Assistant — Extensão Chrome Split-Screen</h1>
  <p><b>Acesse a Inteligência Artificial do Google Gemini instantaneamente no painel lateral do navegador sem trocar de aba.</b></p>

  <p align="center">
    <img src="https://img.shields.io/badge/Chrome_Extension-Manifest_V3-4285F4?style=for-the-badge&logo=google-chrome" alt="Manifest V3"/>
    <img src="https://img.shields.io/badge/Google_Gemini-Web-8E75B2?style=for-the-badge&logo=google" alt="Gemini"/>
    <img src="https://img.shields.io/badge/UI-Split--Screen-FF6C37?style=for-the-badge" alt="Split Screen"/>
    <img src="https://img.shields.io/badge/Licença-Acadêmica%20%2F%20Comercial-red?style=for-the-badge&logo=shield" alt="Licença"/>
  </p>
</div>

---

> [!WARNING]
> **LICENCIAMENTO CONDICIONAL**
> Este projeto possui licença acadêmica e pessoal gratuita. Para **qualquer fim lucrativo ou comercial**, é obrigatório o pagamento de comissões/licença. Leia o arquivo [`LICENSE.md`](file:///LICENSE.md).

---

## 📌 Visão Geral do Projeto

O **Gemini Sidebar Assistant** é uma extensão focada em **produtividade sem interrupções**. Ela resolve a fadiga do *context switching* (alternância constante de abas), permitindo que estudantes, desenvolvedores e redatores consultem o Google Gemini em um painel lateral fixo (Split-Screen) enquanto continuam trabalhando na aba principal.

A extensão utiliza a moderna API de **Side Panel do Manifest V3** combinada com regras de manipulação declarativa de cabeçalhos HTTP (`declarativeNetRequest`), permitindo a incorporação fluida da interface web.

---

## 🏗️ Arquitetura da Extensão

```mermaid
graph TD
    User["👤 Usuário"] -->|Clique no Ícone / Atalho| ExtensionIcon["🔘 Ícone da Extensão"]
    ExtensionIcon -->|Dispara API chrome.sidePanel| SidePanel["📱 Side Panel Lateral"]
    
    subgraph "Service Worker & Headers Engine"
        SidePanel -->|Requisita gemini.google.com| DNR["🛡️ DeclarativeNetRequest (rules.json)"]
        DNR -->|Remove X-Frame-Options & CSP Restritivos| GeminiWeb["🌐 Interface Web do Google Gemini"]
    end
    
    GeminiWeb -->|Renderiza em iframe seguro| SidePanel
```

---

## 🌟 Principais Recursos

- ⚡ **Side Panel Nativo:** Barra lateral fixa que não desaparece ao clicar fora (diferente de popups tradicionais).
- 🔄 **Bypass Inteligente de Iframe:** Utiliza a API `declarativeNetRequest` do Chrome para ajustar cabeçalhos HTTP necessários para renderização limpa no painel.
- 🎯 **Foco em Produtividade:** Estude documentos, analise códigos no GitHub ou redija e-mails com a IA ao seu lado em tempo real.
- 🔒 **Privacidade Total:** Não coleta históricos, não insere rastreadores e não armazena dados de navegação do usuário.

---

## 📦 Como Instalar no Seu Navegador

1. **Baixar o repositório:**
   ```bash
   git clone https://github.com/Eduardo00073/gemini-sidebar-assistant.git
   ```
2. Abra seu navegador (Chrome, Edge ou Brave) e acesse: `chrome://extensions/`
3. Ative o **Modo do Desenvolvedor** no canto superior direito.
4. Clique em **Carregar sem compactação** (Load unpacked) e escolha a pasta clonada.
5. Abra o painel lateral do seu navegador e selecione a extensão!

---

## 📄 Licenciamento e Contato

- **Desenvolvedor:** Eduardo Junior Alcântara da Silva
- 🌐 **Website:** [www.prof-eduardo.com](https://www.prof-eduardo.com/)
- 💼 **LinkedIn:** [linkedin.com/in/edu7](https://www.linkedin.com/in/edu7/)

---

## ⭐ Gostou do projeto?

Se esta extensão te ajudou ou despertou seu interesse, deixe uma **estrela** — isso ajuda outros desenvolvedores a encontrarem o repositório e me motiva a continuar evoluindo.

### 🔗 Outros projetos relacionados

🤖 [Nano Web Agent](https://github.com/Eduardo00073/nano-web-agent) — agente de IA autônomo para navegadores web.

🐙 [Git Essentials](https://github.com/Eduardo00073/git-essentials) — guia completo de Git e GitHub, do básico ao avançado.

### 🤝 Quer contribuir?

Dê uma olhada no [CONTRIBUTING.md](CONTRIBUTING.md) e nas issues marcadas como `good first issue`. Toda contribuição é bem-vinda — desde relatar um bug até sugerir uma nova funcionalidade.

---

<div align="center">
  <p>© 2026 Eduardo Junior Alcântara da Silva. Todos os direitos reservados.</p>
</div>
