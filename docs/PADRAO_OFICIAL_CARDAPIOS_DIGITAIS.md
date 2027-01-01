# Padrão Oficial dos Cardápios Digitais — CONEXUS Digital Solutions

**Versão:** 1.0 (Baseada na Auditoria Completa dos Cardápios Digitais)  
**Status:** Proposta Oficial para Aprovação (sem alterações em código, preços ou deploy nesta etapa)  
**Documentos relacionados:**  
- [ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md](file:///C:/Documentos/Projetos%20Web/Websites/Conexus%20BR/conexus-website/docs/ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md)  
- [servicos/cardapio-digital/index.html](file:///C:/Documentos/Projetos%20Web/Websites/Conexus%20BR/conexus-website/servicos/cardapio-digital/index.html)

---

## 1. Governança e Regras Gerais

1. **Nomenclatura oficial dos planos:** utilizar exclusivamente **Cardápio Digital Essencial** e **Cardápio Digital Plus** em páginas comerciais, propostas, materiais de venda e metadados dos projetos (evitar variações como "Plano Plus" ou "Digital Plus" isolado).
2. **Preservação de funcionalidades existentes:** projetos que já possuam recursos extras em relação ao seu plano de destino **não devem ter funcionalidades removidas** durante a padronização.
3. **Política de preços vigente (inalterada):** todos os valores comerciais definidos neste documento permanecem congelados conforme tabela aprovada.
4. **Regra estrita sobre Painel Administrativo:** **não anunciar, prometer ou exibir** qualquer painel administrativo do cliente em páginas comerciais, demos, propostas ou comunicações de venda, pois o recurso ainda não foi implementado.
5. **Produto sazonal independente:** campanhas comemorativas/temporárias (como o **Bella Festa**) constituem oferta sazonal própria e não seguem a grade de recorrência mensal dos planos Essencial e Plus.

---

## 2. Definição Oficial dos Planos

### 2.1 Cardápio Digital Essencial

Indicado para negócios locais e operações enxutas que precisam vender pelo WhatsApp com visual profissional, controle simples de variações e zero taxa de implantação.

| Item | Definição Oficial |
| :--- | :--- |
| **Mensalidade** | **R$ 49,90/mês** |
| **Implantação (Setup)** | **Gratuita (R$ 0)** |
| **Fidelidade / Contrato** | **Sem fidelidade** |
| **Capacidade do catálogo** | **Até 30 produtos** |
| **Alterações avulsas** | **R$ 29,90 por pacote de cinco (5) alterações simples** |

**Escopo funcional obrigatório:**
- **Carrinho/sacola com miniaturas** dos produtos, controle de quantidade, subtotal e cálculo automático de taxa de entrega (incluindo regra de frete grátis quando configurada).
- **Variações simples de produtos** (ex.: tamanhos, sabores únicos ou opções básicas de preparo/acompanhamento).
- **Pedido estruturado via WhatsApp** com seleção de **entrega**, **retirada** e **formas de pagamento** (Pix, Cartão Crédito/Débito, Dinheiro com troco).
- **QR Code geral** do cardápio digital (acesso direto à URL principal do estabelecimento).
- **Tema Dark/Light** alternável pelo usuário.
- **Compartilhamento Open Graph** (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) configurado com imagem compatível para preview em WhatsApp e redes sociais.

**Não incluído no padrão comercial do Essencial:**
- Banners promocionais dedicados.
- Montadores interativos complexos e combos personalizados avançados.
- Vitrine de redes sociais configuráveis.
- QR Code individual por mesa.
- Agendamento estruturado de encomendas.
- Alterações mensais incluídas e suporte prioritário.

---

### 2.2 Cardápio Digital Plus

Indicado para operações que demandam maior profundidade de catálogo, personalização complexa de pedidos, identidade visual promocional, atendimento presencial por mesa ou agendamento sob encomenda.

| Item | Definição Oficial |
| :--- | :--- |
| **Mensalidade** | **R$ 89,90/mês** |
| **Implantação (Setup)** | **R$ 199** |
| **Fidelidade / Contrato** | **Contrato de 12 meses** |
| **Capacidade do catálogo** | **Até 50 produtos** |
| **Alterações incluídas** | **Dez (10) alterações simples mensais incluídas** |
| **Atendimento** | **Suporte prioritário** |

**Escopo funcional obrigatório:**
- **Todos os recursos do Cardápio Digital Essencial** (sacola com miniaturas, WhatsApp estruturado, entrega/retirada, formas de pagamento completas, QR Code geral, Dark/Light e Open Graph).
- **Personalização avançada de produtos** (ex.: pizza meio a meio, bordas, múltiplos grupos de seleção com limites, pesos/tamanhos variados, edição completa do item).
- **Montadores interativos e combos personalizados** (ex.: monte seu açaí, monte sua marmita, self-service, bolo personalizado, kit festa/doces, combos com seleção de itens).
- **Banners promocionais** na interface para destaque de campanhas, ofertas do dia ou combos.
- **Redes sociais configuráveis** seguindo integralmente a especificação de [ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md](file:///C:/Documentos/Projetos%20Web/Websites/Conexus%20BR/conexus-website/docs/ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md) (links configuráveis por estabelecimento, renderização condicional, sem limite artificial de redes, acessibilidade WCAG e suporte Dark/Light).

**Escopo funcional condicional (*quando aplicável ao modelo de negócio*):**
- **Consumo no local + QR Code individual por mesa** (ex.: pizzarias, restaurantes, padarias com salão, açaiterias com mesas), utilizando parâmetro de identificação na URL (como `?mesa=`) e tela/modal de impressão.
- **Agendamento de encomendas** com campos específicos de data e janela de horário (ex.: confeitarias sob encomenda, padarias para encomenda de bolos inteiros/kits).

---

### 2.3 Tabela Comparativa Oficial dos Planos

| Critério / Recurso | Cardápio Digital Essencial | Cardápio Digital Plus |
| :--- | :--- | :--- |
| **Mensalidade** | R$ 49,90/mês | R$ 89,90/mês |
| **Implantação** | Gratuita | R$ 199 |
| **Fidelidade** | Sem fidelidade | Contrato de 12 meses |
| **Limite de produtos** | Até 30 produtos | Até 50 produtos |
| **Alterações** | R$ 29,90 por pacote de 5 avulsas | 10 alterações simples mensais incluídas |
| **Suporte** | Suporte padrão / comercial | Suporte prioritário |
| **Carrinho com miniaturas** | Obrigatório | Obrigatório |
| **Variações de produtos** | Simples | Simples + Personalização avançada |
| **Montadores interativos e combos** | Não incluído | Obrigatório |
| **Banners promocionais** | Não incluído | Obrigatório |
| **Redes sociais configuráveis** | Não incluído | Obrigatório |
| **WhatsApp + Entrega + Retirada** | Obrigatório | Obrigatório |
| **Consumo no local / mesa** | Opcional conforme loja | Obrigatório quando aplicável |
| **Formas de pagamento (Pix, Cartão, Dinheiro/Troco)** | Obrigatório | Obrigatório |
| **QR Code geral** | Obrigatório | Obrigatório |
| **QR Code individual por mesa** | Não incluído | Obrigatório quando aplicável |
| **Agendamento de encomendas** | Não incluído | Obrigatório quando aplicável |
| **Tema Dark/Light** | Obrigatório | Obrigatório |
| **Open Graph (preview de compartilhamento)** | Obrigatório | Obrigatório |

---

## 3. Produto Sazonal Independente (Bella Festa)

- **Classificação:** Produto sazonal independente (fora dos planos recorrentes Essencial e Plus).
- **Aplicação:** Campanhas sazonais (ex.: Ceia de Natal, Páscoa, datas comemorativas) com modelo comercial próprio e período definido.
- **Regras de comunicação:** Não deve ser exibido na vitrine comercial como exemplo de assinatura mensal Essencial nem Plus, e toda funcionalidade descrita no card comercial deve corresponder exatamente ao que está implementado no código-fonte.

---

## 4. Padrões Técnicos Transversais (Checklist de Qualidade CONEXUS)

Estes padrões aplicam-se na padronização técnica futura dos cardápios (após aprovação):

1. **Miniaturas no carrinho/sacola:** todo item adicionado deve exibir miniatura (`<img>` com fallback seguro) em ambos os planos.
2. **Open Graph e compartilhamento:** `og:image` deve apontar para imagem `.webp` ou `.jpg` (recomendado `1200x630`), preferencialmente em URL absoluta, evitando `.svg` em `og:image` por incompatibilidade com WhatsApp/Meta.
3. **Redes sociais (exclusivo Plus):** nunca deixar URLs genéricas hardcoded (como `https://instagram.com`) nem o `@` da agência (`conexus.press`); usar configuração centralizada do cliente conforme `ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md`.
4. **Cálculo de entrega:** quando `freeDeliveryThreshold` estiver configurado na loja, a função de cálculo de subtotal/total no carrinho e no checkout deve aplicar automaticamente a isenção da taxa de entrega ao atingir o limite.
5. **Formas de pagamento padronizadas:** explicitar opções distintas (Pix, Cartão de Crédito, Cartão de Débito, Dinheiro com campo de troco) tanto na interface de checkout quanto na mensagem enviada ao WhatsApp.
6. **Padronização de contato demo:** conferir e unificar o telefone de demonstração (`5541991569590` vs. `554191569590` presente em demos mais antigas).
7. **Política de `robots` meta:** definir explicitamente se os subdomínios de demonstração (`*.conexus.press`) devem usar `noindex, nofollow` (atualmente apenas Forno & Grão e Tempero da Casa utilizam) enquanto sites finais de clientes permitem indexação.

---

## 5. Classificação Oficial dos Projetos

| Projeto | Segmento | Produtos / Categorias Atuais | Classificação Oficial | Aplicabilidade de Mesa / Encomenda |
| :--- | :--- | :--- | :--- | :--- |
| **Bora Lanches** | Hamburgueria / Lanches | 21 produtos / 5 categorias | **Cardápio Digital Essencial** | QR geral; mesa N/A; encomenda N/A |
| **Brasa Nobre** | Espetinhos / Grill (em criação) | 0 (pasta vazia) | **Cardápio Digital Essencial** | QR geral; mesa N/A; encomenda N/A |
| **Bella Italia** | Pizzaria | 40 produtos / 8 categorias | **Cardápio Digital Plus** | QR por mesa aplicável (já possui 20); encomenda N/A |
| **Forno & Grão** | Padaria & Confeitaria | 48 produtos / 8 categorias | **Cardápio Digital Plus** | QR por mesa aplicável (já possui 20); encomenda aplicável |
| **Açaí Vibe** | Açaiteria | 30 produtos / 6 categorias | **Cardápio Digital Plus** | QR por mesa aplicável (já possui 12); encomenda N/A |
| **Tempero da Casa** | Restaurante / Marmitaria | 30 produtos / 7 categorias | **Cardápio Digital Plus** | Avaliar QR por mesa (salão); encomenda N/A |
| **Doce Encanto** | Confeitaria & Doces | 40 produtos / 8 categorias | **Cardápio Digital Plus** | Mesa N/A (salvo bistrô); encomenda aplicável |
| **Bella Festa** | Ceia / Sazonal Natalino | 18 produtos / 3 categorias | **Produto Sazonal Independente** | Retirada/reserva sazonal conforme definição do produto |

---

## 6. Checklists Individuais de Correções por Projeto

> **Observação:** Todos os itens abaixo foram levantados diretamente da auditoria dos arquivos-fonte atuais e devem ser executados **sem remover funcionalidades já existentes** e somente após aprovação deste padrão.

### 6.1 Bora Lanches — **Cardápio Digital Essencial** ✅ *(Padronizado e Publicado — 02/12/2026)*
Diretório: `Cardapios/Bora_Lanches` (21 produtos / 5 categorias) | Produção: `https://boralanches.conexus.press/` | Commit: `312d15b`

- **Já conforme ao plano Essencial:**
  - [x] Quantidade de produtos dentro do limite (21 ≤ 30).
  - [x] Variações/opções de produtos e edição na sacola (`src/components/ProductModal.tsx`).
  - [x] Fluxo de WhatsApp, entrega, retirada e formas de pagamento (`src/components/CheckoutModal.tsx`).
  - [x] Tema Dark/Light implementado e contraste revisado (`stone-850` corrigido).
  - [x] Preservar grupos de adicionais e os 3 combos existentes em `src/data/products.ts` (não remover).
- **Adequações executadas e validadas em produção (`https://boralanches.conexus.press/`):**
  - [x] **Miniaturas na sacola:** exibida miniatura (`<img>` com fallback seguro, `72×72` / `80×80`, padrão visual aprovado do Doce Encanto) em `src/components/CartDrawer.tsx`.
  - [x] **QR Code geral:** implementado `src/components/QRCodeModal.tsx` (acesso no Header e Footer) com download em alta resolução (`1200×1440` PNG), cópia de link e compartilhamento pelo WhatsApp.
  - [x] **Open Graph e Twitter Cards:** tags `og:*` e `twitter:*` completas em `index.html` com imagem personalizada `https://boralanches.conexus.press/images/og-bora-lanches.jpg` (`1200×630`, HTTP 200) e `<meta name="robots" content="noindex, nofollow">` preservado.
  - [x] **Correção de frete grátis:** cálculo centralizado em `src/utils/pricing.ts` (`freeDeliveryThreshold: 80.00`), sincronizado entre `CartContext`, `CartDrawer` (com barra de progresso), `CheckoutModal` e `src/utils/whatsapp.ts`.
  - [x] **Remover link da agência no header:** link hardcoded `https://www.instagram.com/conexus.press/` removido de `src/components/Header.tsx`; identificação padronizada como **Cardápio Digital Essencial**.
  - [x] **Conferir telefone demo:** unificado para `whatsappNumber: '5541991569590'` (`+55 41 99156-9590`) em `src/data/storeConfig.ts`.
  - [x] **Auditoria de fotografias:** todas as 21 imagens verificadas em produção (substituída a antiga colagem de capas em `combo-duas-pessoas.webp` por composição editorial dos produtos do combo).

---

### 6.2 Brasa Nobre — **Cardápio Digital Essencial**
Diretório: `Cardapios/Brasa_Nobre` (diretório atualmente vazio)

- **Pendências de criação do zero no padrão Essencial:**
  - [ ] Estruturar catálogo inicial respeitando o teto de **até 30 produtos**.
  - [ ] Implementar **sacola/carrinho com miniaturas**, controle de quantidade e cálculo automático de entrega/frete grátis (sem divergência entre banner e cálculo).
  - [ ] Implementar **variações simples de produtos** compatíveis com o segmento (ex.: ponto, acompanhamentos simples ou tamanhos).
  - [ ] Implementar seleção de **entrega** e **retirada**, **formas de pagamento** (Pix, Cartão Crédito/Débito, Dinheiro/troco) e envio estruturado ao **WhatsApp**.
  - [ ] Implementar **QR Code geral** do cardápio (com opção de visualização e impressão/download).
  - [ ] Implementar alternância de tema **Dark/Light**.
  - [ ] Configurar metadados **Open Graph** completos em `index.html` com imagem `.webp`/`.jpg`.
  - [ ] Garantir escopo estritamente Essencial (sem vitrine de redes sociais configuráveis, sem banners promocionais avançados, sem montadores complexos de combos e sem menção a painel administrativo).

---

### 6.3 Bella Italia — **Cardápio Digital Plus**
Diretório: `Cardapios/Bella_Italia` (40 produtos / 8 categorias)

- **Já conforme ao plano Plus:**
  - [x] Quantidade de produtos dentro do limite (40 ≤ 50).
  - [x] Sacola com miniaturas (`src/components/CartDrawer.tsx` linha 214) e frete grátis automático ≥ R$ 130 (`src/utils/pricing.ts`).
  - [x] Personalização avançada (`src/components/PizzaModal.tsx`: meio a meio, bordas, adicionais).
  - [x] Entrega, retirada, consumo na mesa, 4 formas de pagamento + troco e WhatsApp estruturado.
  - [x] QR Code individual para 20 mesas (`src/components/TableQrCodesView.tsx` + `?mesa=`).
  - [x] Dark/Light, Open Graph, Twitter Cards e Schema.org `Restaurant` (`index.html`).
- **Pendências para adequação ao padrão Plus:**
  - [ ] **Redes sociais configuráveis:** implementar configuração e exibição de redes sociais em `src/config/restaurantConfig.ts`, `src/components/Header.tsx` e/ou `src/components/Footer.tsx` conforme `ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md` (atualmente 0 links).
  - [ ] **Banners promocionais:** revisar/padronizar seção de banner promocional (hoje possui Hero e `src/components/HighlightsSection.tsx` com 4 cards em destaque) para atender explicitamente ao padrão visual de promoções/combos Plus.
  - [ ] **Combos personalizados (melhoria recomendada):** avaliar evolução dos itens da categoria `combos` (`Combo Famiglia`, `Combo Casal`, `Combo Amici` em `src/data/menuData.ts`), que hoje usam modal simples sem seletor interativo dos sabores do combo.
  - [ ] **QR Code geral:** garantir acesso explícito ao QR Code geral da loja além da visão de QR Codes das 20 mesas (se aplicável na interface).
  - [ ] **Agendamento de encomendas:** classificar formalmente como **não aplicável (N/A)** para pizzaria de pronta-entrega.
  - [ ] **Conferir telefone demo:** validar `whatsappNumber: '554191569590'` em `src/config/restaurantConfig.ts`.

---

### 6.4 Forno & Grão — **Cardápio Digital Plus**
Diretório: `Cardapios/Forno_e_Grao` (48 produtos / 8 categorias)

- **Já conforme ao plano Plus:**
  - [x] Quantidade de produtos dentro do limite (48 ≤ 50).
  - [x] Sacola com miniaturas (`src/components/CartDrawer.tsx` linha 190) e frete grátis automático ≥ R$ 95.
  - [x] Personalização avançada (`src/components/ProductCustomizationModal.tsx` com pesos, opções únicas/múltiplas e `maxSelections`).
  - [x] Entrega, retirada, consumo na mesa e WhatsApp.
  - [x] QR Code individual para 20 mesas (`src/components/TableQrModal.tsx` + `?mesa=`).
  - [x] Dark/Light, Open Graph e Twitter Cards (`index.html`).
- **Pendências para adequação ao padrão Plus:**
  - [ ] **Formas de pagamento (crítico):** implementar seletor de formas de pagamento (Pix, Cartão Crédito/Débito, Dinheiro/troco) em `src/components/CartDrawer.tsx` e enviar o dado em `src/utils/whatsapp.ts` (atualmente inexistente).
  - [ ] **Redes sociais configuráveis:** implementar links configuráveis conforme `ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md` (atualmente 0 links).
  - [ ] **Banners promocionais:** adicionar seção dedicada de banners promocionais/combos (atualmente `src/components/HeroSection.tsx` possui apenas busca e avisos rápidos).
  - [ ] **Agendamento de encomendas:** adicionar seleção estruturada de data e horário para encomendas em `src/components/CartDrawer.tsx` e `src/utils/whatsapp.ts` (aplicável a bolos inteiros/encomendas de padaria e confeitaria).
  - [ ] **Combos personalizados:** validar se há combos montáveis além dos combos/kits atuais e adicionar seletor interativo quando pertinente.
  - [ ] **Substituir imagens provisórias:** trocar os 4 produtos marcados com `provisionalImageNote` em `src/data/bakeryCatalog.ts` (`bolo-de-fuba` linha 789, `bolo-de-laranja` linha 808, `mocha` linha 1053, `suco-de-morango` linha 1113).
  - [ ] **Revisar meta `robots`:** avaliar `<meta name="robots" content="noindex, nofollow">` em `index.html` (linha 18) segundo a política adotada para demos.

---

### 6.5 Açaí Vibe — **Cardápio Digital Plus**
Diretório: `Cardapios/Acai_Vibe` (30 produtos / 6 categorias)

- **Já conforme ao plano Plus:**
  - [x] Quantidade de produtos dentro do limite (30 ≤ 50).
  - [x] Montador interativo `src/components/CustomAcaiBuilderModal.tsx` + personalização em `src/components/ProductModal.tsx`.
  - [x] Barra de progresso e cálculo automático de frete grátis ≥ R$ 65 (`CartDrawer.tsx` e `CheckoutModal.tsx`).
  - [x] Entrega, retirada, consumo na mesa, 4 formas de pagamento + troco e WhatsApp.
  - [x] QR Code individual para 12 mesas (`src/components/TableQrCodesView.tsx`).
  - [x] Tema Dark/Light implementado.
- **Pendências para adequação ao padrão Plus:**
  - [ ] **Miniaturas na sacola:** adicionar renderização de `<img>` dos produtos em `src/components/CartDrawer.tsx` (linhas 102–174 atualmente não exibem miniaturas).
  - [ ] **Redes sociais configuráveis:** implementar sistema de redes sociais conforme `ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md` (atualmente 0 links).
  - [ ] **Banners promocionais:** adicionar área dedicada de banners promocionais além do `HeroBanner.tsx` estático.
  - [ ] **Correção de Open Graph:** substituir em `index.html` (linhas 20 e 26) a imagem relativa em SVG (`/images/banner/acai-vibe-banner-16x9-safemargin.svg`) por imagem `.webp` ou `.jpg` (1200×630) com URL absoluta.
  - [ ] **Combos personalizados:** avaliar evolução dos combos fixos em `src/data/products.ts` para permitirem personalização interativa de complementos/tamanhos (hoje apenas `monte-seu-acai` é interativo).
  - [ ] **Agendamento de encomendas:** classificar formalmente como **não aplicável (N/A)** para açaiteria de consumo imediato.

---

### 6.6 Tempero da Casa — **Cardápio Digital Plus**
Diretório: `Cardapios/Tempero_da_Casa` (30 produtos / 7 categorias)

- **Já conforme ao plano Plus:**
  - [x] Quantidade de produtos dentro do limite (30 ≤ 50).
  - [x] Miniaturas na sacola (`src/components/CartDrawer.tsx` linha 139).
  - [x] Montadores interativos (`src/components/MonteMarmitaModal.tsx` e `src/components/SelfServiceModal.tsx`).
  - [x] Dark/Light, Open Graph e Twitter Cards (`index.html`).
  - [x] WhatsApp e modalidades entrega/retirada (`src/components/CheckoutModal.tsx`).
- **Pendências para adequação ao padrão Plus:**
  - [ ] **QR Code (geral e por mesa quando aplicável):** implementar sistema de QR Code geral do cardápio e, caso o restaurante atenda em mesas/salão, QR Code individual por mesa (atualmente não possui nenhum QR Code).
  - [ ] **Banners promocionais:** renderizar área de banners promocionais/hero em `src/App.tsx` (atualmente `src/config/storeConfig.ts` linha 17 define `bannerPath`, mas nenhum banner é exibido na página).
  - [ ] **Redes sociais configuráveis:** implementar sistema de redes sociais conforme `ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md` (atualmente 0 links).
  - [ ] **Combos personalizados:** adicionar categoria e montador/opções de combos (ex.: combo família ou marmita + bebida + sobremesa), já que atualmente só existem os montadores de marmita e self-service.
  - [ ] **Cálculo de entrega e pagamento completo:** substituir o texto fixo `"A combinar / balcão"` em `src/components/CartDrawer.tsx` (linha 249) por cálculo configurável de taxa de entrega; desmembrar a opção `Cartão` em `Cartão de Crédito` e `Cartão de Débito` em `src/components/CheckoutModal.tsx` (linha 325); avaliar inclusão de opção de consumo no local/mesa.
  - [ ] **Revisar meta `robots`:** avaliar `<meta name="robots" content="noindex, nofollow">` em `index.html` (linha 11).

---

### 6.7 Doce Encanto — **Cardápio Digital Plus**
Diretório: `Cardapios/Doce_Encanto` (40 produtos / 8 categorias)

- **Já conforme ao plano Plus:**
  - [x] Quantidade de produtos dentro do limite (40 ≤ 50).
  - [x] Miniaturas na sacola (`src/components/CartDrawer.tsx` linha 131).
  - [x] Montadores interativos e combos personalizados (`src/components/CustomCakeModal.tsx`, `src/components/CustomKitDocesModal.tsx`, `src/components/ProductModal.tsx`).
  - [x] Entrega, retirada, 4 formas de pagamento + troco e WhatsApp (`src/components/CheckoutModal.tsx`).
  - [x] QR Code geral (`src/components/QRCodeModal.tsx`), Dark/Light e Open Graph (`index.html`).
- **Pendências para adequação ao padrão Plus:**
  - [ ] **Redes sociais configuráveis:** substituir o link genérico hardcoded `href="https://instagram.com"` em `src/components/Footer.tsx` (linha 29) pelo modelo configurável de `ESPECIFICACAO_PLANO_PLUS_REDES_SOCIAIS.md` via `src/config/storeConfig.ts`.
  - [ ] **Agendamento estruturado de encomendas:** adicionar campos estruturados de data e faixa de horário no checkout (`src/components/CheckoutModal.tsx` linhas 285–294 atualmente oferecem apenas um campo de texto livre `"Observações gerais ou data desejada"`).
  - [ ] **Banners promocionais:** criar seção dedicada de banners promocionais (atualmente há apenas banner principal estático e `src/components/CommercialCtaSection.tsx`).
  - [ ] **Twitter Cards:** adicionar metadados `twitter:*` em `index.html` (linhas 1–30) para paridade com Open Graph.
  - [ ] **Taxa de entrega:** avaliar adição de cálculo explícito de taxa de entrega no carrinho/checkout caso aplicável ao modelo da confeitaria.
  - [ ] **QR Code por mesa:** classificar formalmente como **não aplicável (N/A)** se mantido o foco exclusivo em encomendas/retirada/delivery (manter o `QRCodeModal.tsx` geral).

---

### 6.8 Bella Festa — **Produto Sazonal Independente**
Diretório: `Cardapios/Natal_2026/Digital_Natal_2026` (18 produtos / 3 categorias)

- **Escopo atual verificado:**
  - Catálogo temático de ceias com sacola lateral + miniaturas (`CartItem.tsx`), Dark/Light, QR Code de compartilhamento no rodapé (`Footer.tsx`), WhatsApp (`WhatsAppCheckout.tsx` e `utils/whatsapp.ts`) e Open Graph (`index.html`).
- **Pendências para alinhamento comercial e técnico:**
  - [ ] **Corrigir inconsistência comercial:** na página [servicos/cardapio-digital/index.html](file:///C:/Documentos/Projetos%20Web/Websites/Conexus%20BR/conexus-website/servicos/cardapio-digital/index.html) (linha 752) e em `src/i18n/pt.js` (`model2Desc`), remover ou adequar a promessa de *"cálculo de porções, produtos por quilo e reservas antecipadas"*, pois nenhuma dessas três funcionalidades existe hoje em `Natal_2026/Digital_Natal_2026` (a menos que sejam implementadas antes da campanha).
  - [ ] **Posicionar como produto sazonal independente:** remover qualquer associação automática com as grades mensais Essencial/Plus na comunicação comercial.
  - [ ] **Desvincular Instagram hardcoded da agência:** substituir `@conexus.press` hardcoded em `src/data/settings.ts` (linha 10) por configuração clara de demonstração ou do cliente sazonal.
  - [ ] **Evoluções opcionais do produto sazonal:** caso se deseje transformar em encomenda completa na próxima temporada, adicionar seletor de entrega/retirada, data/horário de retirada sazonal e formas de pagamento em `WhatsAppCheckout.tsx` e `utils/whatsapp.ts`.

---

## 7. Checklist de Alinhamento da Página Comercial (`conexus-website`) — Pós-Aprovação

> **Executar somente após aprovação deste documento.**

- [ ] **Unificar nomenclatura dos planos** em `servicos/cardapio-digital/index.html`, `src/i18n/pt.js` (e demais idiomas `en.js`, `es.js`): adotar exclusivamente **Cardápio Digital Essencial** e **Cardápio Digital Plus** (corrigindo divergências entre HTML estático e chaves i18n como `plan1Contract`, `plan2Setup`, `rowContractPlus`, `rowCart` / `rowCartVal`).
- [ ] **Atualizar tabela comparativa e cards de planos** em `servicos/cardapio-digital/index.html` para refletir fielmente os dois planos definidos na Seção 2 deste documento (incluindo *QR Code individual por mesa, quando aplicável*, *Agendamento de encomendas, quando aplicável*, *10 alterações simples mensais incluídas* e *R$ 29,90 por pacote de 5 alterações avulsas*), mantendo todos os preços inalterados.
- [ ] **Atualizar badges/selos da vitrine de demonstrações** em `servicos/cardapio-digital/index.html`:
  - `Bora Lanches` → **Cardápio Digital Essencial**
  - `Brasa Nobre` → **Cardápio Digital Essencial** (quando publicado)
  - `Bella Italia` → **Cardápio Digital Plus**
  - `Forno & Grão` → **Cardápio Digital Plus**
  - `Açaí Vibe` → **Cardápio Digital Plus** (e corrigir título de `"Açaiteria Express & Açaí no Copo"` para **Açaí Vibe**)
  - `Tempero da Casa` → **Cardápio Digital Plus**
  - `Doce Encanto` → **Cardápio Digital Plus**
  - `Bella Festa` → **Produto Sazonal Independente** (corrigindo a descrição `model2Desc`)
- [ ] **Revisar toda a página** para garantir ausência absoluta de menção a painel administrativo.
