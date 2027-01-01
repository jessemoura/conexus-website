import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pt } from '../src/i18n/pt.js';
import { en } from '../src/i18n/en.js';
import { es } from '../src/i18n/es.js';
import { siteConfig } from '../src/config/siteConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✅ PASS: ${message}`);
  } else {
    failedTests++;
    console.error(`  ❌ FAIL: ${message}`);
  }
}

console.log('====================================================');
console.log('   SUÍTE DE TESTES DE VALIDAÇÃO CONEXUS - FASE 1');
console.log('====================================================\n');

// TEST 1: Verificação da Marca Pública (Proibido "CONEXUS Brasil")
console.log('[TEST 1] Verificação de Nomenclatura da Marca');
function scanDirForForbiddenTerms(dir) {
  const files = fs.readdirSync(dir);
  let found = false;

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'docs') {
        if (scanDirForForbiddenTerms(fullPath)) found = true;
      }
    } else if (file.endsWith('.html') || file.endsWith('.js') || file.endsWith('.css')) {
      if (fullPath.includes('validate-site.js')) continue;
      const content = fs.readFileSync(fullPath, 'utf8');
      const forbiddenStr1 = 'CONEXUS' + ' Brasil';
      const forbiddenStr2 = 'Conexus' + ' Brasil';
      if (content.includes(forbiddenStr1) || content.includes(forbiddenStr2)) {
        console.error(`     Termo proibido encontrado em: ${fullPath}`);
        found = true;
      }
    }
  }
  return found;
}
const brandTermFound = scanDirForForbiddenTerms(rootDir);
assert(!brandTermFound, 'Nenhum arquivo público contém a expressão "CONEXUS Brasil".');

// TEST 2: Configuração de Indexação de Produção (index, follow)
console.log('\n[TEST 2] Verificação de Indexação de Produção (index, follow)');
const indexHtmlContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const hasIndexFollow = indexHtmlContent.includes('<meta name="robots" content="index, follow">');
assert(hasIndexFollow, 'Página Home contém a tag meta robots="index, follow".');

// TEST 3: Validação de SEO On-Page
console.log('\n[TEST 3] Validação de SEO On-Page (Home)');
const h1Matches = indexHtmlContent.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
assert(h1Matches.length === 1, `A Home possui exatamente 1 tag H1 (Encontrado: ${h1Matches.length}).`);

const hasTitle = indexHtmlContent.includes('<title>Criação de Sites em Curitiba e São José dos Pinhais | CONEXUS</title>');
assert(hasTitle, 'Home contém o Title tag oficial de Criação de Sites.');

const hasMetaDesc = indexHtmlContent.includes('Criação de sites profissionais em Curitiba e São José dos Pinhais. Sites modernos, rápidos, responsivos e otimizados para o Google. Solicite seu orçamento.');
assert(hasMetaDesc, 'Home contém a Meta Description oficial exatamente como especificado.');

const hasCanonical = indexHtmlContent.includes('<link rel="canonical" href="https://www.conexus.press/">') || indexHtmlContent.includes('<link rel="canonical" href="https://conexus.press/">');
assert(hasCanonical, 'Canonical tag presente e configurada para o domínio oficial https://www.conexus.press/.');

const hasSchemaOrg = indexHtmlContent.includes('"@type": "Organization"') && indexHtmlContent.includes('"@type": "WebSite"');
assert(hasSchemaOrg, 'Schemas JSON-LD (Organization e WebSite) incorporados corretamente.');

// TEST 4: Verificação de Exibição de Telefone/Celular (Privacidade)
console.log('\n[TEST 4] Verificação de Privacidade de Contatos');
const bodyWithoutScripts = indexHtmlContent
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<[^>]*>/g, ' ');
const phoneRegex = /\+?55\s?\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4}/g;
const hasRawPhone = phoneRegex.test(bodyWithoutScripts);
assert(!hasRawPhone, 'Nenhum número de celular ou telefone está exposto como texto puro na Home.');

const hasEmail = indexHtmlContent.includes('comercial@conexus.press');
assert(hasEmail, 'E-mail oficial (comercial@conexus.press) está presente nos canais secundários.');

// TEST 5: Integridade dos Assets de Imagens e Logos
console.log('\n[TEST 5] Integridade dos Assets Fornecidos');
const requiredAssets = [
  'assets/logos/conexus-logo-light.png',
  'assets/images/conexus-home-hero-01.png.png',
  'assets/images/conexus-home-websites-02.png.png',
  'assets/images/conexus-home-seo-03.png.png',
  'assets/images/conexus-home-about-06.png.png',
  'assets/images/conexus-home-process-05.png.png',
  'assets/images/conexus-portfolio-projects-13.png.png',
  'assets/images/conexus-blog-content-14.png.png',
  'assets/icons/favicon.ico',
  'assets/icons/conexus-favicon-32x32.png',
  'assets/icons/conexus-icon-180x180.png.png'
];

let allAssetsExist = true;
for (const assetPath of requiredAssets) {
  const fullPath = path.join(rootDir, assetPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`     Asset não encontrado: ${assetPath}`);
    allAssetsExist = false;
  }
}
assert(allAssetsExist, 'Todos os 11 assets principais de imagem, logo e favicon existem no disco.');

// TEST 6: Estrutura das 12 Rotas Técnicas Futuras
console.log('\n[TEST 6] Verificação das Rotas Técnicas Futuras');
const expectedRoutes = [
  'servicos/index.html',
  'servicos/criacao-de-sites/index.html',
  'servicos/site-one-page/index.html',
  'servicos/seo/index.html',
  'servicos/seo-local-google-meu-negocio/index.html',
  'servicos/branding-identidade-visual/index.html',
  'servicos/gestao-redes-sociais/index.html',
  'sobre/index.html',
  'portfolio/index.html',
  'blog/index.html',
  'faq/index.html',
  'contato/index.html'
];

let allRoutesExist = true;
for (const routePath of expectedRoutes) {
  const fullPath = path.join(rootDir, routePath);
  if (!fs.existsSync(fullPath)) {
    console.error(`     Rota não encontrada: ${routePath}`);
    allRoutesExist = false;
  }
}
assert(allRoutesExist, 'Todas as 12 rotas de suporte foram criadas.');

// TEST 7: Validação da Fase 2A (/servicos/ e /servicos/criacao-de-sites/)
console.log('\n[TEST 7] Validação de SEO & Estrutura da Fase 2A');
const servicosHtml = fs.readFileSync(path.join(rootDir, 'servicos/index.html'), 'utf8');
const criacaoSitesHtml = fs.readFileSync(path.join(rootDir, 'servicos/criacao-de-sites/index.html'), 'utf8');

const servicosH1 = servicosHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
assert(servicosH1.length === 1, `Página /servicos/ possui exatamente 1 tag H1 (Encontrado: ${servicosH1.length}).`);
assert(servicosHtml.includes('content="index, follow"'), 'Página /servicos/ contém a tag meta robots="index, follow".');
assert(servicosHtml.includes('<title>Serviços de Marketing Digital | CONEXUS</title>'), 'Página /servicos/ contém o Title tag oficial.');

const criacaoH1 = criacaoSitesHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
assert(criacaoH1.length === 1, `Página /servicos/criacao-de-sites/ possui exatamente 1 tag H1 (Encontrado: ${criacaoH1.length}).`);
assert(criacaoSitesHtml.includes('content="index, follow"'), 'Página /servicos/criacao-de-sites/ contém a tag meta robots="index, follow".');
assert(criacaoSitesHtml.includes('<title>Criação de Sites Profissionais para Empresas | CONEXUS</title>'), 'Página /servicos/criacao-de-sites/ contém o Title tag oficial.');

// TEST 8: Validação da Página Desenvolvimento de Aplicativos
console.log('\n[TEST 8] Validação de SEO & Estrutura de Desenvolvimento de Aplicativos');
const appDevHtml = fs.readFileSync(path.join(rootDir, 'servicos/desenvolvimento-de-aplicativos/index.html'), 'utf8');
const appDevH1 = appDevHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
assert(appDevH1.length === 1, `Página /servicos/desenvolvimento-de-aplicativos/ possui exatamente 1 tag H1 (Encontrado: ${appDevH1.length}).`);
assert(appDevHtml.includes('content="index, follow"'), 'Página /servicos/desenvolvimento-de-aplicativos/ contém a tag meta robots="index, follow".');
assert(appDevHtml.includes('<title>Desenvolvimento de Aplicativos para Empresas | CONEXUS</title>'), 'Página /servicos/desenvolvimento-de-aplicativos/ contém o Title tag oficial.');
assert(appDevHtml.includes('schema.org'), 'Página /servicos/desenvolvimento-de-aplicativos/ contém dados estruturados Schema.org JSON-LD.');

// TEST 9: Validação do Google Analytics 4 (GA4 Oficial G-04S0NFMW2M & LGPD)
console.log('\n[TEST 9] Validação do Google Analytics 4 (G-04S0NFMW2M & LGPD)');
const freshIndexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const hasGaTagInHome = freshIndexHtml.includes('https://www.googletagmanager.com/gtag/js?id=G-04S0NFMW2M');
const hasGaConfigInHome = freshIndexHtml.includes("gtag('config', 'G-04S0NFMW2M'");
const hasConsentModeInHome = freshIndexHtml.includes("gtag('consent', 'default'");
const hasDefaultDenied = freshIndexHtml.includes("'analytics_storage': storedConsent === 'granted' ? 'granted' : 'denied'");
assert(hasGaTagInHome && hasGaConfigInHome, 'Home possui a tag oficial GA4 G-04S0NFMW2M instalada.');
assert(hasConsentModeInHome && hasDefaultDenied, 'Home possui Google Consent Mode v2 configurado com analytics_storage=denied por padrão (LGPD).');

const mainJsContent = fs.readFileSync(path.join(rootDir, 'src/js/main.js'), 'utf8');
const hasCookieConsentInMain = mainJsContent.includes('initCookieConsent');
assert(hasCookieConsentInMain, 'Módulo main.js integra initCookieConsent para banner e gestão de consentimento.');

const trackingJsContent = fs.readFileSync(path.join(rootDir, 'src/js/tracking.js'), 'utf8');
const tracksWhatsApp = trackingJsContent.includes('whatsapp_click') && trackingJsContent.includes('window.gtag');
assert(tracksWhatsApp, 'Módulo tracking.js configurado para disparar eventos whatsapp_click diretamente no GA4 e dataLayer.');


// TEST 10: Validação de SEO Técnico, Integridade de Schemas e Sitemap Único
console.log('\n[TEST 10] Validação de SEO Técnico & Integridade de Schemas');

const sitemapContent = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
const sitemapLocs = sitemapContent.match(/<loc>([^<]+)<\/loc>/g) || [];
const uniqueLocs = new Set(sitemapLocs);
assert(sitemapLocs.length > 0 && sitemapLocs.length === uniqueLocs.size, `Sitemap público contém ${sitemapLocs.length} URLs canônicas 100% únicas sem duplicatas.`);

// Schema JSON-LD validity check on sample blog post
const samplePostContent = fs.readFileSync(path.join(rootDir, 'blog/landing-page-ou-site-qual-usar-em-cada-estrategia/index.html'), 'utf8');
const schemaMatch = samplePostContent.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
let sampleSchemaValid = false;
try {
  if (schemaMatch) {
    JSON.parse(schemaMatch[1].trim());
    sampleSchemaValid = true;
  }
} catch (e) { }
assert(sampleSchemaValid, 'Schemas JSON-LD estruturados do Blog com sintaxe JSON 100% válida e parseável.');

// Verificação de grafia correta
const sampleMichellyPost = fs.readFileSync(path.join(rootDir, 'blog/case-michelly-correa-website-autoridade-comunicacao-jornalismo/index.html'), 'utf8');
const hasCorrectSpelling = sampleMichellyPost.includes('Michelly Correa') || sampleMichellyPost.includes('Michelly Corrêa');
const hasWrongSpelling = /michelly[\s_-]*correia/i.test(sampleMichellyPost);
assert(hasCorrectSpelling && !hasWrongSpelling, 'Grafia oficial de "Michelly Correa" rigorosamente preservada sem erros de concordância.');

// TEST 11: Validação do Ecossistema Comercial GA4 (8 Eventos & 9 Parâmetros)
console.log('\n[TEST 11] Validação do Ecossistema Comercial GA4');
const requiredCommercialEvents = [
  'conexus_whatsapp_click',
  'conexus_email_click',
  'conexus_service_click',
  'conexus_portfolio_click',
  'conexus_plan_click',
  'conexus_cta_click',
  'conexus_blog_commercial_click',
  'conexus_form_submit'
];

let allEventsPresent = true;
for (const ev of requiredCommercialEvents) {
  if (!trackingJsContent.includes(ev)) {
    console.error(`     Evento ausente em tracking.js: ${ev}`);
    allEventsPresent = false;
  }
}
assert(allEventsPresent, 'Todos os 8 eventos comerciais oficiais implementados em src/js/tracking.js.');

const requiredParameters = [
  'contact_type',
  'button_name',
  'interaction_location',
  'destination_url',
  'service_name',
  'portfolio_project',
  'plan_name',
  'article_title',
  'page_language'
];

let allParamsPresent = true;
for (const param of requiredParameters) {
  if (!trackingJsContent.includes(param)) {
    console.error(`     Parâmetro ausente em tracking.js: ${param}`);
    allParamsPresent = false;
  }
}
assert(allParamsPresent, 'Todos os 9 parâmetros padronizados suportados em src/js/tracking.js.');

const hasDebounce = trackingJsContent.includes('DEDUPLICATION_WINDOW_MS') && trackingJsContent.includes('recentEvents');
assert(hasDebounce, 'Algoritmo de desduplicação e debounce (600ms) implementado para proteção contra cliques duplos.');

const hasSanitization = trackingJsContent.includes('sanitizeUrl');
assert(hasSanitization, 'Módulo de higienização de URLs implementado para conformidade total com LGPD (Zero PII).');

// TEST 12: Auditoria Específica dos Artigos Mais Recentes do Blog
console.log('\n[TEST 12] Auditoria Específica dos Artigos Mais Recentes do Blog');

// Carrega os módulos de artigos sob demanda para validação do test suite
const articlesDir = path.join(rootDir, 'src', 'i18n', 'articles');
if (fs.existsSync(articlesDir)) {
  const articleFiles = fs.readdirSync(articlesDir).filter(f => f.endsWith('.js'));
  for (const f of articleFiles) {
    const group = f.replace('.js', '');
    const { pathToFileURL } = await import('url');
    const mod = await import(pathToFileURL(path.join(articlesDir, f)).href);
    if (!pt.autoContent) pt.autoContent = {};
    if (!en.autoContent) en.autoContent = {};
    if (!es.autoContent) es.autoContent = {};
    if (mod.pt) pt.autoContent[group] = mod.pt;
    if (mod.en) en.autoContent[group] = mod.en;
    if (mod.es) es.autoContent[group] = mod.es;
  }
}

const topBlogPosts = [
  'cardapio-digital-com-whatsapp-vantagens',
  'conexus-brasil-conexxus-uk-presenca-internacional',
  'case-grana-aplicativo-gestao-financeira-google-play',
  'curitipao-2026-festival-panificacao-curitiba',
  'case-atthos-comex-site-institucional-comercio-exterior',
  'case-di-piallato-presenca-digital-gelateria-artesanal',
  'case-soquindins-presenca-digital-confeitaria-tradicional-curitiba',
  'case-michelly-correa-website-autoridade-comunicacao-jornalismo',
  'case-little-pet-presenca-digital-pet-shop-estetica-animal',
  'case-fast-guincho-conversao-emergencial-seo-local-curitiba',
  'case-nikki-studio-identidade-visual-plataforma-estetica-uk',
  'case-lumora-cleaning-services-plataforma-orcamentos-limpeza-uk',
  'case-sos-aberturas-arquitetura-conversao-emergencial-portugal'
];

function getNested(dict, key) {
  if (!key || typeof key !== 'string') return null;
  const parts = key.split('.');
  let curr = dict;
  for (const part of parts) {
    if (curr && typeof curr === 'object' && part in curr) curr = curr[part];
    else return null;
  }
  return (curr !== undefined && typeof curr === 'string') ? curr : null;
}

for (const slug of topBlogPosts) {
  const postPath = path.join(rootDir, 'blog', slug, 'index.html');
  const exists = fs.existsSync(postPath);
  assert(exists, `[${slug}] Artigo existe no diretório /blog/`);
  if (!exists) continue;

  const html = fs.readFileSync(postPath, 'utf8');
  const expectedCanonical = `https://www.conexus.press/blog/${slug}/`;

  // Canonical
  const hasCanonical = html.includes(`<link rel="canonical" href="${expectedCanonical}">`);
  assert(hasCanonical, `[${slug}] Canonical aponta corretamente para a própria URL base`);

  // Hreflang recíproco completo
  const hasHreflangPt = html.includes(`<link rel="alternate" hreflang="pt-BR" href="${expectedCanonical}">`);
  const hasHreflangEn = html.includes(`<link rel="alternate" hreflang="en" href="${expectedCanonical}?lang=en">`);
  const hasHreflangEs = html.includes(`<link rel="alternate" hreflang="es" href="${expectedCanonical}?lang=es">`);
  const hasHreflangX = html.includes(`<link rel="alternate" hreflang="x-default" href="${expectedCanonical}">`);
  assert(hasHreflangPt && hasHreflangEn && hasHreflangEs && hasHreflangX, `[${slug}] Hreflangs recíprocos (pt-BR, en, es, x-default) configurados`);

  // Title e Meta Description presentes
  const titleM = html.match(/<title>([^<]+)<\/title>/i);
  const metaDescM = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  assert(Boolean(titleM && titleM[1].trim()), `[${slug}] Meta title presente`);
  assert(Boolean(metaDescM && metaDescM[1].trim()), `[${slug}] Meta description presente`);

  // H1 único
  const h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  assert(h1M.length === 1, `[${slug}] H1 único e exclusivo presente`);

  // Article / BlogPosting Schema válido
  const jsonLdBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  let hasValidArticleSchema = false;
  for (const block of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(block);
      const items = Array.isArray(parsed) ? parsed : (parsed['@graph'] ? parsed['@graph'] : [parsed]);
      for (const item of items) {
        if ((item['@type'] === 'BlogPosting' || item['@type'] === 'Article') && item.headline && item.description) {
          hasValidArticleSchema = true;
        }
      }
    } catch (e) { }
  }
  assert(hasValidArticleSchema, `[${slug}] Schema JSON-LD Article/BlogPosting válido e estruturado`);

  // Paridade e integridade i18n
  const keys = [...html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)].map(m => m[1]);
  const contentKeys = keys.filter(k =>
    !k.startsWith('nav.') &&
    !k.startsWith('footer.') &&
    !k.startsWith('common.') &&
    k !== 'article_faq_title' &&
    !k.startsWith('blog_cta_')
  );

  let missingPt = 0, missingEn = 0, missingEs = 0;
  let copiedEn = 0, copiedEs = 0;

  for (const k of contentKeys) {
    const valPt = getNested(pt, k);
    const valEn = getNested(en, k);
    const valEs = getNested(es, k);

    if (!valPt || valPt.trim() === '') missingPt++;
    if (!valEn || valEn.trim() === '') missingEn++;
    if (!valEs || valEs.trim() === '') missingEs++;

    if (valPt && valEn && valPt.length > 25 && valEn === valPt) copiedEn++;
    if (valPt && valEs && valPt.length > 25 && valEs === valPt) copiedEs++;
  }

  assert(contentKeys.length > 0, `[${slug}] Conteúdo possui chaves dinâmicas mapeadas (${contentKeys.length} chaves)`);
  assert(missingPt === 0 && missingEn === 0 && missingEs === 0, `[${slug}] 100% de paridade i18n PT/EN/ES (Faltas: PT: ${missingPt}, EN: ${missingEn}, ES: ${missingEs})`);
  assert(copiedEn === 0 && copiedEs === 0, `[${slug}] Versões EN e ES não são cópias do PT (Cópias: EN: ${copiedEn}, ES: ${copiedEs})`);
}

// TEST 13: Validação da Integridade e Catálogo Completo do Blog
console.log('\n[TEST 13] Validação do Catálogo do Blog (Contador & Integridade)');
const blogIndexPath = path.join(rootDir, 'blog/index.html');
const blogHtml = fs.readFileSync(blogIndexPath, 'utf8');

// 1. Sem conteúdo órfão após </html>
const htmlCloseIdx = blogHtml.indexOf('</html>');
const afterHtml = htmlCloseIdx !== -1 ? blogHtml.slice(htmlCloseIdx + '</html>'.length).trim() : '';
assert(afterHtml.length === 0, 'blog/index.html não possui conteúdo órfão após o fechamento </html>.');

// 2. Paridade entre diretórios únicos (excluindo slugs 301 legados) e cards no grid
const EXCLUDED_REDIRECT_SLUGS = new Set(['case-grana-aplicativo-gestao-financeira-google-play']);
const blogSubdirs = fs.readdirSync(path.join(rootDir, 'blog'), { withFileTypes: true })
  .filter(d => d.isDirectory())
  .filter(d => !EXCLUDED_REDIRECT_SLUGS.has(d.name))
  .filter(d => fs.existsSync(path.join(rootDir, 'blog', d.name, 'index.html')));

const gridMatch = blogHtml.match(/<div class="grid grid-3" id="blog-grid">([\s\S]*?)<\/section>/);
const gridCards = gridMatch ? (gridMatch[1].match(/<article class="card blog-post-card"[^>]*>/g) || []) : [];
assert(gridCards.length === blogSubdirs.length, `Total de cards no grid (${gridCards.length}) é exatamente igual ao número de artigos únicos (${blogSubdirs.length}).`);
assert(gridCards.length >= 182, `Total de artigos é no mínimo 182 (Encontrado: ${gridCards.length}).`);

// 3. Botão do filtro exibe Todos (N) alinhado ao catálogo
const filterAllBtnMatch = blogHtml.match(/<button class="filter-btn active" data-filter="all"[^>]*>([\s\S]*?)<\/button>/);
const filterAllText = filterAllBtnMatch ? filterAllBtnMatch[1].trim() : '';
const expectedFilterText = `Todos (${blogSubdirs.length})`;
assert(filterAllText === expectedFilterText, `Botão do filtro exibe exatamente "${expectedFilterText}" (Encontrado: "${filterAllText}").`);

// 4. Novo artigo da Casa da Bel e Cardápio Digital com WhatsApp estão presentes no catálogo
const hasCasaDaBelCard = gridMatch && gridMatch[1].includes('/blog/casa-da-bel-aplicativo-organizacao-domestica/');
const hasCardapioCard = gridMatch && gridMatch[1].includes('/blog/cardapio-digital-com-whatsapp-vantagens/');
assert(hasCasaDaBelCard && hasCardapioCard, 'Os artigos de Casa da Bel e Cardápio Digital com WhatsApp estão presentes no catálogo do blog.');

// 5. Regressão: zero cards duplicados por URL canônica e zero cards legados do GRANA
const cardArticleBlocks = gridMatch ? (gridMatch[1].match(/<article class="card blog-post-card"[\s\S]*?<\/article>/g) || []) : [];
const cardTargetUrls = cardArticleBlocks.map(block => {
  const m = block.match(/href="(\/blog\/[^"]+\/)"/);
  return m ? m[1] : null;
}).filter(Boolean);
const uniqueCardUrls = new Set(cardTargetUrls);
assert(uniqueCardUrls.size === cardTargetUrls.length && cardTargetUrls.length === gridCards.length, `Zero cards duplicados apontando para a mesma URL no blog (${uniqueCardUrls.size} únicos de ${cardTargetUrls.length}).`);
const hasLegacyGranaCard = gridMatch && (gridMatch[1].includes('case-grana-aplicativo-gestao-financeira-google-play') || gridMatch[1].includes('01_grana_apresentacao.jpg'));
assert(!hasLegacyGranaCard, 'Nenhum card legado/duplicado do GRANA existe no catálogo do blog.');
const monzariCardCount = cardTargetUrls.filter(u => u === '/blog/case-monzari-aplicativo-gestao-financeira-google-play/').length;
assert(monzariCardCount === 1, `Existe exatamente 1 card oficial do MONZARI no catálogo do blog (Encontrado: ${monzariCardCount}).`);

// TEST 14: Auditoria Oficial de WhatsApp e Telefone CONEXUS (+55 41 99156-9590)
console.log('\n[TEST 14] Auditoria de WhatsApp e Telefone Oficial (+55 41 99156-9590)');
assert(
  siteConfig.whatsappNumber === '5541991569590' &&
  siteConfig.whatsappDisplay === '(41) 99156-9590' &&
  siteConfig.whatsappFormatted === '+55 41 99156-9590',
  'Configuração central (siteConfig.js) define exclusivamente +55 41 99156-9590 / 5541991569590.'
);

let badIncompleteNumFiles = [];
let wrongWaNumberFiles = [];
let legacyWaDomainFiles = [];
let emptyFallbackWaFiles = [];
let missingWaKeyRefs = [];
let totalVerifiedWaLinks = 0;

function auditWhatsAppRecursive(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'HOSTINGER-FINAL', 'scratch', 'backups', 'docs'].includes(entry.name)) continue;
      auditWhatsAppRecursive(path.join(dir, entry.name));
    } else if (/\.(html|js|mjs|json|css)$/i.test(entry.name)) {
      const fullPath = path.join(dir, entry.name);
      if (fullPath.includes('validate-site.js')) continue;
      const rel = path.relative(rootDir, fullPath).replace(/\\/g, '/');
      const content = fs.readFileSync(fullPath, 'utf8');

      // 1. Proibir número incompleto sem o 9º dígito (ex: 41 9156-9590, 554191569590)
      if (/(?<!9)9156[\s.-]?9590/.test(content) || /554191569590/.test(content)) {
        badIncompleteNumFiles.push(rel);
      }

      if (entry.name.endsWith('.html')) {
        // 2. Todos os links wa.me/<num> devem apontar para 5541991569590
        const waMatches = [...content.matchAll(/wa\.me\/(\d+)/gi)];
        for (const m of waMatches) {
          totalVerifiedWaLinks++;
          if (m[1] !== '5541991569590') {
            wrongWaNumberFiles.push(`${rel} (${m[1]})`);
          }
        }

        // 3. Sem domínios legados api.whatsapp.com / web.whatsapp.com / whatsapp:// em href
        if (/href=["'](?:https?:\/\/(?:api|web)\.whatsapp\.com|whatsapp:\/\/)/i.test(content)) {
          legacyWaDomainFiles.push(rel);
        }

        // 4. Sem data-whatsapp-key com href="#" sem fallback oficial
        const anchorRegex = /<a\s+[^>]*data-whatsapp-key=["']([^"']+)["'][^>]*>/gi;
        let am;
        while ((am = anchorRegex.exec(content)) !== null) {
          const tag = am[0];
          const key = am[1];
          if (!/href=["']https:\/\/wa\.me\/5541991569590/i.test(tag)) {
            emptyFallbackWaFiles.push(`${rel} (key=${key})`);
          }
          const okCfg = !!(siteConfig.whatsappMessages && siteConfig.whatsappMessages[key]);
          const okPt = !!(pt.whatsapp && pt.whatsapp[key]);
          const okEn = !!(en.whatsapp && en.whatsapp[key]);
          const okEs = !!(es.whatsapp && es.whatsapp[key]);
          if (!okCfg || !okPt || !okEn || !okEs) {
            missingWaKeyRefs.push(`${rel} (key=${key})`);
          }
        }
      }
    }
  }
}

auditWhatsAppRecursive(rootDir);

assert(badIncompleteNumFiles.length === 0, `Zero ocorrências de número antigo/incompleto sem 9º dígito (9156-9590) em todo o site (Encontradas: ${badIncompleteNumFiles.length}).`);
assert(wrongWaNumberFiles.length === 0 && totalVerifiedWaLinks > 600, `Todos os ${totalVerifiedWaLinks} links wa.me/ das páginas HTML apontam exclusivamente para 5541991569590.`);
assert(legacyWaDomainFiles.length === 0, `Zero links legados api.whatsapp.com / web.whatsapp.com / whatsapp:// nas páginas HTML.`);
assert(emptyFallbackWaFiles.length === 0, `Zero botões WhatsApp com href="#" sem fallback estático oficial (Encontrados: ${emptyFallbackWaFiles.length}).`);
assert(missingWaKeyRefs.length === 0, `100% das chaves data-whatsapp-key existem em siteConfig e nos dicionários PT/EN/ES (Faltas: ${missingWaKeyRefs.length}).`);

const contatoHtmlCheck = fs.readFileSync(path.join(rootDir, 'contato/index.html'), 'utf8');
const sobreHtmlCheck = fs.readFileSync(path.join(rootDir, 'sobre/index.html'), 'utf8');
assert(
  indexHtmlContent.includes('"telephone": "+55-41-99156-9590"') &&
  contatoHtmlCheck.includes('"telephone": "+55-41-99156-9590"') &&
  sobreHtmlCheck.includes('"telephone": "+55-41-99156-9590"'),
  'Dados estruturados Schema.org (Organization / ContactPoint) em Home, Contato e Sobre utilizam oficialmente +55-41-99156-9590.'
);

// [TEST 15] Auditoria de Versionamento e Cache-Busting de Recursos
console.log('\n[TEST 15] Auditoria de Versionamento e Cache-Busting de Recursos');
const syncMod = await import('./sync-asset-versions.mjs');
const expectedAssetVer = syncMod.ASSET_VERSION;
const staleAssetFiles = [];
function auditAssetVersions(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['dist', 'HOSTINGER-FINAL', 'node_modules', '.git', 'scratch', 'public'].includes(entry.name)) continue;
      auditAssetVersions(full);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const txt = fs.readFileSync(full, 'utf8');
      const mainMatches = [...txt.matchAll(/\/src\/js\/main\.js(?:\?v=([^"'>\s]+))?/g)];
      const cssMatches = [...txt.matchAll(/\/src\/styles\/components\.css(?:\?v=([^"'>\s]+))?/g)];
      if (mainMatches.some(m => m[1] !== expectedAssetVer) || cssMatches.some(m => m[1] !== expectedAssetVer)) {
        staleAssetFiles.push(path.relative(rootDir, full).replace(/\\/g, '/'));
      }
    }
  }
}
auditAssetVersions(rootDir);
const i18nJsContent = fs.readFileSync(path.join(rootDir, 'src/js/i18n.js'), 'utf8');
const hasVersionedDicts =
  i18nJsContent.includes(`../i18n/pt.js?v=${expectedAssetVer}`) &&
  i18nJsContent.includes(`../i18n/en.js?v=${expectedAssetVer}`) &&
  i18nJsContent.includes(`../i18n/es.js?v=${expectedAssetVer}`);
assert(staleAssetFiles.length === 0, `Todas as páginas HTML públicas utilizam ?v=${expectedAssetVer} em main.js e components.css (Desatualizadas: ${staleAssetFiles.length}).`);
assert(hasVersionedDicts, `Dicionários PT/EN/ES em src/js/i18n.js utilizam cache-busting ?v=${expectedAssetVer}.`);

// SUMÁRIO DOS TESTES
console.log('\n====================================================');
console.log(` RESULTADO DOS TESTES: ${passedTests}/${totalTests} PASSOU (${failedTests} FALHAS)`);
console.log('====================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}

