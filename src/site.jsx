import React, { useEffect, useMemo, useRef, useState } from 'react';
import { allRoutes, servicePages, pestPages, infoPages } from './content.js';

const PHONE = '554836280047';
const DISPLAY_PHONE = '(48) 3628-0047';
const EMAIL = 'nservicos@nservicos.net';
const DEFAULT_MESSAGE = 'Olá! Vim pelo site da N. Serviços e gostaria de um orçamento.';
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
const withBase = (path) => `${BASE}${path}`;
const LOGO = withBase('/assets/logomarca-nservicos-original.png');

export const SITE_ORIGIN = 'https://nservicos.net';
export const ROUTES = allRoutes;
export const pageForPath = (url) => ROUTES.find((page) => page.path === (url.endsWith('/') ? url : `${url}/`)) || ROUTES[0];

const pestData = [
  { name: 'Aranhas', room: 'Área de serviço', service: 'Aranhas e escorpiões', slug: 'aranhas', serviceSlug: 'aranhas-e-escorpioes', note: 'Encontrou uma aranha? Observe à distância e conte onde ela apareceu.' },
  { name: 'Baratas', room: 'Cozinha', service: 'Baratas', slug: 'baratas', serviceSlug: 'baratas', note: 'A identificação do foco ajuda a definir o manejo mais adequado.' },
  { name: 'Cupins e brocas', room: 'Sala', service: 'Cupins e brocas', slug: 'cupins-e-brocas', serviceSlug: 'cupins-e-brocas', note: 'Sinais em madeira merecem inspeção para identificar o tipo de ocorrência.' },
  { name: 'Escorpiões', room: 'Área de serviço', service: 'Aranhas e escorpiões', slug: 'escorpioes', serviceSlug: 'aranhas-e-escorpioes', note: 'Não tente manipular o animal; priorize manter distância.' },
  { name: 'Formigas', room: 'Cozinha', service: 'Manejo integrado de pragas', slug: 'formigas', serviceSlug: 'manejo-integrado-de-pragas', note: 'A identificação do caminho e dos pontos de acesso ajuda na inspeção.' },
  { name: 'Moscas', room: 'Cozinha', service: 'Desinsetização', slug: 'moscas', serviceSlug: 'desinsetizacao', note: 'Conte à equipe quais áreas e horários concentram a ocorrência.' },
  { name: 'Mosquitos', room: 'Área externa', service: 'Desinsetização', slug: 'mosquitos', serviceSlug: 'desinsetizacao', note: 'Informe os ambientes e possíveis pontos de água observados.' },
  { name: 'Pulgas', room: 'Sala', service: 'Pulgas e carrapatos', slug: 'pulgas', serviceSlug: 'pulgas-e-carrapatos', note: 'Uma avaliação considera o local em que os sinais foram observados.' },
  { name: 'Ratos', room: 'Despensa', service: 'Desratização', slug: 'ratos', serviceSlug: 'desratizacao', note: 'Não toque em sinais encontrados; informe à equipe o local e a frequência.' },
  { name: 'Traças', room: 'Quarto', service: 'Traças', slug: 'tracas', serviceSlug: 'tracas', note: 'Indique se encontrou sinais em roupas, livros ou itens armazenados.' },
];

const services = [
  { title: 'Manejo integrado de pragas', path: '/servicos/manejo-integrado-de-pragas/', category: 'Controle de pragas', description: 'Inspeção, identificação e plano de manejo adequado ao ambiente.' },
  { title: 'Desinsetização', path: '/servicos/desinsetizacao/', category: 'Controle de pragas', description: 'Manejo de insetos com orientação técnica para o ambiente atendido.' },
  { title: 'Desratização', path: '/servicos/desratizacao/', category: 'Controle de pragas', description: 'Manejo de roedores e orientação para reduzir condições favoráveis.' },
  { title: 'Prevenção contra acesso de pássaros e morcegos', path: '/servicos/prevencao-passaros-morcegos/', category: 'Controle de pragas', description: 'Medidas de prevenção contra acesso de pássaros e morcegos; não inclui promessa de retirada.' },
  { title: 'Cupins e brocas', path: '/servicos/cupins-e-brocas/', category: 'Controle de pragas', description: 'Inspeção e identificação de sinais em estruturas e peças de madeira.' },
  { title: 'Baratas', path: '/servicos/baratas/', category: 'Controle de pragas', description: 'Orientação técnica para controle de baratas em diferentes ambientes.' },
  { title: 'Pulgas e carrapatos', path: '/servicos/pulgas-e-carrapatos/', category: 'Controle de pragas', description: 'Avaliação do ambiente e definição do manejo indicado.' },
  { title: 'Aranhas e escorpiões', path: '/servicos/aranhas-e-escorpioes/', category: 'Controle de pragas', description: 'Inspeção e manejo profissional, com cuidado para pessoas e ambiente.' },
  { title: 'Traças', path: '/servicos/tracas/', category: 'Controle de pragas', description: 'Identificação da ocorrência e avaliação do espaço afetado.' },
  { title: 'Limpeza e desinfecção de caixas d’água', path: '/servicos/limpeza-caixas-dagua/', category: 'Higienização técnica', description: 'Limpeza e desinfecção de caixas d’água conforme a necessidade do local.' },
  { title: 'Limpeza e desinfecção de ar-condicionado', path: '/servicos/limpeza-ar-condicionado/', category: 'Higienização técnica', description: 'Higienização técnica dos equipamentos de ar-condicionado.' },
  { title: 'Sanitização de ambientes', path: '/servicos/sanitizacao-de-ambientes/', category: 'Sanitização', description: 'Pulverização ou nebulização com amônia quaternária de 5ª geração.' },
];

const sectors = [
  'Residências', 'Escolas', 'Comércio', 'Indústrias', 'Unidades de saúde',
  'Hotéis e motéis', 'Pousadas e clubes', 'Transportes', 'Armazéns e depósitos',
  'Supermercados', 'Padarias', 'Portos e entrepostos', 'Granjas',
];

const seasonalTips = ['No verão, observe o entorno do imóvel e mantenha alimentos e resíduos protegidos.', 'No outono, verifique frestas, telas e pontos de armazenamento.', 'No inverno, observe sinais em áreas internas e locais pouco movimentados.', 'Na primavera, confira áreas externas, ralos e pontos de entrada.'];
const monthsLong = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const months = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const emergencyTips = {
  Escorpião: 'Mantenha distância e não tente tocar ou capturar o animal. Em caso de picada, procure atendimento médico imediatamente, principalmente se a vítima for criança. Ligue 192 se precisar de ajuda de emergência.',
  Aranha: 'Não manipule o animal. Em caso de picada, procure atendimento médico imediatamente, principalmente se a vítima for criança. Ligue 192 se precisar de ajuda de emergência.',
  Rato: 'Evite contato direto com o animal e com sinais encontrados. Em caso de mordida ou arranhão, procure atendimento médico imediatamente, principalmente para crianças. Se houver emergência, ligue 192.',
};

function wa(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}
function serviceMessage(service, detail = '') {
  const part = detail ? ` ${detail}` : '';
  return `Olá! Vim pelo site da N. Serviços e gostaria de um orçamento para ${service}.${part}`;
}
function goTo(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function Wordmark() {
  return <a className="logo-link" href={withBase('/')} aria-label="N. Serviços — página inicial"><img src={LOGO} alt="N. Serviços — Conservação Patrimonial" width="1000" height="701" /></a>;
}
function Button({ href, children, className = '', onClick, type = 'button' }) {
  const cn = `button ${className}`.trim();
  if (href) return <a className={cn} href={href} onClick={onClick}>{children}<span aria-hidden="true" className="button-arrow">↗</span></a>;
  return <button type={type} className={cn} onClick={onClick}>{children}</button>;
}

function Header({ onEmergency }) {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', menu);
    return () => document.body.classList.remove('menu-open');
  }, [menu]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);
  const close = () => setMenu(false);
  return <header className="site-header">
    <div className="header-inner">
      <Wordmark />
      <nav className={`nav-main ${menu ? 'nav-open' : ''}`} aria-label="Navegação principal">
        <a href={withBase('/#servicos')} onClick={close}>Serviços</a>
        <a href={withBase('/#radar')} onClick={close}>Radar de pragas</a>
        <a href={withBase('/#como-contratar')} onClick={close}>Como contratar</a>
        <a href={withBase('/quem-somos/')} onClick={close}>Quem somos</a>
        <a href={withBase('/contato/')} onClick={close}>Contato</a>
        <Button className="nav-mobile-cta" href={wa()}>Pedir orçamento</Button>
      </nav>
      <div className="header-actions">
        <button className="emergency-link" type="button" onClick={onEmergency}><span className="emergency-dot" /> Emergência</button>
        <Button className="header-cta" href={wa()}>Pedir orçamento</Button>
        <button className={`menu-toggle ${menu ? 'is-open' : ''}`} type="button" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
      </div>
    </div>
    {menu && <button aria-label="Fechar navegação" className="menu-scrim" onClick={close} />}
  </header>;
}

function SiteFooter() {
  return <footer className="site-footer" id="contato">
    <div className="footer-main wrap">
      <div className="footer-brand"><Wordmark /><p>Protegendo seu patrimônio e a saúde de quem você ama.</p><span className="since-pill">Desde 2004</span></div>
      <div className="footer-column"><h3>Conheça</h3><a href={withBase('/#servicos')}>Serviços</a><a href={withBase('/quem-somos/')}>Quem somos</a><a href={withBase('/servicos/manejo-integrado-de-pragas/')}>Manejo integrado de pragas</a><a href={withBase('/franquia/')}>Seja um franqueado</a></div>
      <div className="footer-column"><h3>Fale conosco</h3><a href={withBase('/contato/')}>Contato e inspeção</a><a href="tel:+554836280047">{DISPLAY_PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href="https://goo.gl/maps/q1h4Gr1bEMuT2wWw6" target="_blank" rel="noreferrer">Rua Germano Kuerten, 179<br />Humaitá de Cima, Tubarão/SC<br />CEP 88708-031</a><div className="social-row"><a href="https://www.instagram.com/nservicostb/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/nservicos/" target="_blank" rel="noreferrer">Facebook</a></div></div>
    </div>
    <div className="footer-bottom"><div className="wrap footer-bottom-inner"><span>N. Serviços de Conservação Patrimonial LTDA</span><a href={withBase('/politica-de-privacidade/')}>Política de privacidade</a><span>© N. Serviços</span></div></div>
  </footer>;
}

function FloatingContact() {
  return <><a className="whatsapp-float" href={wa()} aria-label="Pedir orçamento pelo WhatsApp"><span className="wa-mark" aria-hidden="true">W</span><span>Fale conosco</span></a><div className="mobile-bottom"><a href="tel:+554836280047" aria-label="Ligar para a N. Serviços">Ligar</a><a href={wa()}>Pedir orçamento <span aria-hidden="true">↗</span></a></div></>;
}

function TrustStrip() {
  return <div className="trust-strip" aria-label="Informações sobre a N. Serviços"><div className="trust-track">
    {[0,1].map((set) => <div className="trust-group" key={set} aria-hidden={set === 1}>
      <span><i className="trust-icon">2004</i> Desde 2004</span><b />
      <span><i className="trust-icon">01</i> Inspeção gratuita e documentada</span><b />
      <span><i className="trust-icon">✓</i> Produtos registrados</span><b />
      <span><i className="trust-icon">13</i> Segmentos atendidos</span><b />
    </div>)}
  </div></div>;
}

function SectionHeading({ eyebrow, title, description, light = false, level = 'h2' }) {
  const Heading = level;
  return <div className={`section-heading ${light ? 'heading-light' : ''}`}>
    {eyebrow && <span className="eyebrow"><i />{eyebrow}</span>}
    <Heading>{title}</Heading>{description && <p>{description}</p>}
  </div>;
}

function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const SITE_URL = SITE_ORIGIN;

function breadcrumbSchema(pageName, pagePath) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: pageName, item: `${SITE_URL}${pagePath}` },
    ],
  };
}

function Hero({ onStart }) {
  return <section className="hero-section" id="top">
    <div className="hero-grid wrap">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><i /> TUBARÃO · SANTA CATARINA</div>
        <h1>Protegendo seu patrimônio e <em>a saúde de quem você ama.</em></h1>
        <p className="hero-lede">Controle de pragas e higienização técnica com orientação profissional, inspeção gratuita e atenção ao seu ambiente.</p>
        <div className="hero-actions"><Button href={wa()}>Pedir orçamento</Button><Button className="button-outline" onClick={onStart}>Diagnóstico em 30 segundos <span className="play-symbol" aria-hidden="true">▶</span></Button></div>
        <div className="hero-assurance"><span><i className="assurance-check">✓</i> Fundada em 2004</span><span><i className="assurance-check">✓</i> Inspeção gratuita</span><span><i className="assurance-check">✓</i> Produtos registrados</span></div>
      </div>
      <div className="hero-visual" aria-label="Planta interativa do ambiente para selecionar um ponto de interesse">
        <div className="visual-topline"><span>MAPA DO AMBIENTE</span><span className="visual-live"><i /> INTERATIVO</span></div>
        <RadarPlan compact />
        <div className="visual-caption"><span className="caption-pulse"/><span>Selecione um cômodo para saber por onde começar.</span><span className="visual-number">01—10</span></div>
      </div>
    </div>
    <div className="hero-bottom wrap"><span>Atendimento técnico para pessoas, negócios e ambientes.</span><a href="#servicos" onClick={(e) => { e.preventDefault(); goTo('servicos'); }}>Explore nossos serviços <span aria-hidden="true">↓</span></a></div>
  </section>;
}

function RadarPlan({ compact = false }) {
  const [selected, setSelected] = useState(null);
  const zones = [
    { name: 'Cozinha', x: 51, y: 37, pests: ['Baratas', 'Formigas', 'Moscas'] },
    { name: 'Sala', x: 28, y: 61, pests: ['Pulgas', 'Cupins e brocas'] },
    { name: 'Quarto', x: 73, y: 66, pests: ['Aranhas', 'Traças'] },
    { name: 'Área de serviço', x: 78, y: 34, pests: ['Aranhas', 'Escorpiões'] },
    { name: 'Área externa', x: 28, y: 30, pests: ['Mosquitos', 'Ratos'] },
    { name: 'Despensa', x: 51, y: 68, pests: ['Ratos', 'Traças'] },
  ];
  const info = zones.find((z) => z.name === selected);
  const items = info ? info.pests.map((name) => pestData.find((p) => p.name === name)).filter(Boolean) : [];
  const uniqueServices = [...new Set(items.map((p) => p.serviceSlug))].map((slug) => servicePages.find((x) => x.slug === slug)).filter(Boolean);
  return <div className={`radar ${compact ? 'radar-compact' : ''}`}>
    <div className="radar-canvas">
      <div className="radar-grid-lines" aria-hidden="true" />
      <svg className="plan-art" viewBox="0 0 500 330" role="img" aria-label="Esquema ilustrativo de uma planta baixa com cômodos selecionáveis"><path className="plan-outside" d="M47 47H453V285H47Z"/><path className="plan-wall" d="M224 48V145M224 184V284M224 145H300M343 145H453M300 145V212M300 252V284M47 185H129M167 185H224M343 145V179M343 217V285"/><path className="plan-door" d="M224 145a39 39 0 0 0-39 39M300 212a40 40 0 0 1 40 40M129 185a38 38 0 0 1 38 38M343 179a38 38 0 0 0 38 38"/><path className="plan-window" d="M83 47v-8h83v8M283 47v-8h94v8M453 84h9v62h-9M87 285v8h83v-8"/><path className="plan-room-detail" d="M80 73h48v30H80zM264 72h50v27h-50zM360 69h59v38h-59zM63 220h56v37H63zM249 234h31v27h-31zM365 226h65v38h-65z"/><path className="plan-label" d="M92 139h56M279 127h44M378 124h25M70 275h65M255 276h49M375 276h53"/><path className="plan-radar-ring" d="M240 158a42 42 0 1 1 84 0 42 42 0 1 1-84 0Z"/><circle className="plan-radar-core" cx="282" cy="158" r="4"/></svg>
      {zones.map((zone, i) => <button type="button" key={zone.name} className={`radar-point ${selected === zone.name ? 'radar-point-active' : ''}`} style={{ left: `${zone.x}%`, top: `${zone.y}%` }} onClick={() => setSelected(zone.name)} title={zone.name} aria-label={`Ver pragas na ${zone.name}`} aria-pressed={selected === zone.name}><span className="radar-point-ping"/><span className="radar-point-index">0{i + 1}</span><span className="radar-point-name" aria-hidden="true">{zone.name}</span></button>)}
      <div className="radar-compass" aria-hidden="true">N<span>↑</span></div>
    </div>
    <div className={`radar-card ${info ? 'radar-card-visible' : ''}`} aria-live="polite">
      {info ? <><div className="radar-card-head"><span className="radar-card-label">{info.name.toUpperCase()} · OBSERVAÇÃO INICIAL</span><button type="button" className="radar-card-close" aria-label="Fechar detalhes da área" onClick={() => setSelected(null)}>×</button></div><strong>{info.pests.join(' · ')}</strong><p>{items.map((p) => p.note).join(' ')}</p><div className="radar-card-links">{items.map((p) => <a key={p.name} href={withBase(`/pragas/${p.slug}/`)}>{p.name}<span aria-hidden="true">↗</span></a>)}</div>{uniqueServices.map((service) => <div className="radar-service-action" key={service.slug}><a href={withBase(`/servicos/${service.slug}/`)}>Serviço indicado: {service.title}</a><a className="radar-wa" href={wa(serviceMessage(service.title, `Ponto observado: ${info.name}.`))} target="_blank" rel="noreferrer">Orçamento deste ponto ↗</a></div>)}</> : <><span className="radar-card-label">INSPEÇÃO GUIADA</span><strong>{compact ? 'Escolha um cômodo' : 'Comece pelo ambiente'}</strong><p>{compact ? 'Toque em um número para ver os sinais, o serviço indicado e as opções de contato.' : 'Selecione a área onde observou sinais.'}</p></>}
    </div>
  </div>;
}

function ServicesSection() {
  const [filter, setFilter] = useState('Todos');
  const categories = ['Todos', 'Controle de pragas', 'Higienização técnica', 'Sanitização'];
  const shown = filter === 'Todos' ? services : services.filter((service) => service.category === filter);
  return <section className="services-section section-pad" id="servicos">
    <div className="wrap">
      <div className="services-heading-row"><SectionHeading eyebrow="NOSSOS SERVIÇOS" title="Cuidado técnico. Para cada ambiente." description="Do controle de pragas à higienização especializada, o caminho começa pela avaliação do que o local precisa."/><span className="section-index">01 / 03</span></div>
      <div className="service-filters" role="group" aria-label="Filtrar os serviços por categoria">{categories.map((category) => <button type="button" key={category} className={filter === category ? 'filter-active' : ''} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}</button>)}</div>
      <div className="service-grid">{shown.map((service, i) => <a className="service-card reveal" href={withBase(service.path)} key={service.title}>
        <span className="service-card-top"><span>{service.category}</span><span className="service-card-arrow" aria-hidden="true">↗</span></span>
        <span className="service-card-number">{String(i + 1).padStart(2, '0')}</span><h3>{service.title}</h3><p>{service.description}</p><span className="service-card-link">Conhecer o serviço <span aria-hidden="true">→</span></span>
      </a>)}</div>
      <p className="services-note"><span className="note-mark">i</span> Todos os serviços são precedidos por avaliação das necessidades do ambiente. A indicação é feita caso a caso.</p>
    </div>
  </section>;
}

function RadarSection() {
  return <section className="radar-section section-pad" id="radar"><div className="wrap radar-section-layout">
    <div className="radar-copy"><SectionHeading eyebrow="RADAR DE PRAGAS" title="Um sinal é um bom começo." description="Escolha a área em que percebeu algo. O mapa conecta ambientes às 10 pragas da nossa central e ajuda a organizar o próximo passo."/>
      <div className="pest-key">{pestData.map((pest, i) => <span key={pest.name}><i>{String(i + 1).padStart(2, '0')}</i>{pest.name}</span>)}</div>
      <span className="radar-disclaimer">Mapa esquemático para orientação inicial; não substitui a inspeção técnica.</span>
    </div><div className="radar-panel"><div className="radar-panel-label"><span>PLANTA DO AMBIENTE</span><span>TOQUE PARA EXPLORAR</span></div><RadarPlan/></div>
  </div></section>;
}

function HowToHire() {
  const steps = [
    ['01', 'Entre em contato', 'Conte o que observou e em qual ambiente.'],
    ['02', 'Inspeção gratuita e documentada', 'A equipe avalia o local e registra as informações importantes.'],
    ['03', 'Orçamento formal por escrito', 'Receba uma proposta sem compromisso, feita a partir da inspeção.'],
    ['04', 'Agendamento adequado à rotina', 'A execução é combinada em um horário apropriado ao cliente.'],
    ['05', 'Execução e assistência', 'O serviço é realizado conforme o plano, com assistência técnica no período contratado.'],
  ];
  return <section className="hire-section section-pad" id="como-contratar"><div className="wrap">
    <div className="hire-intro"><SectionHeading eyebrow="COMO CONTRATAR" title="Um caminho claro, do primeiro contato à assistência." description="A inspeção é gratuita e documentada. O orçamento é formal, por escrito e sem compromisso."/><div className="inspection-stamp"><span className="stamp-icon">01</span><div><strong>Inspeção gratuita</strong><span>Documentada. Sem compromisso.</span></div></div></div>
    <div className="hire-steps">{steps.map(([n, title, desc]) => <div className="hire-step reveal" key={n}><span className="hire-step-n">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="step-connector" aria-hidden="true">→</span></div>)}</div>
    <div className="hire-terms"><div><span className="terms-label">FORMAS DE CONTRATAÇÃO</span><p><strong>Serviço pontual</strong> ou <strong>contrato de assistência integral</strong>, com prazo mínimo de seis meses.</p></div><Button href={wa()}>Solicitar uma inspeção gratuita</Button></div>
  </div></section>;
}

function Quiz({ open, setOpen }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const dialogRef = useRef(null);
  const questions = [
    { title: 'Em que tipo de local percebeu a ocorrência?', prompt: 'Escolha o ambiente principal.', key: 'local', choices: ['Residência', 'Escola ou unidade de saúde', 'Comércio ou indústria', 'Outro segmento'] },
    { title: 'O que você observou?', prompt: 'Selecione o que mais se aproxima.', key: 'pest', choices: ['Baratas ou outros insetos', 'Ratos ou sinais de roedores', 'Cupins ou pó em madeira', 'Aranhas ou escorpiões', 'Pulgas ou carrapatos', 'Traças', 'Moscas ou mosquitos', 'Pássaros ou morcegos acessando o imóvel', 'Limpeza de caixa d’água', 'Higienização de ar-condicionado', 'Quero sanitizar um ambiente'] },
    { title: 'Onde estão os sinais?', prompt: 'Isso ajuda a contextualizar a recomendação.', key: 'area', choices: ['Área interna', 'Área externa', 'Equipamento ou reservatório', 'Prefiro explicar no contato'] },
    { title: 'Qual é o próximo passo que você prefere?', prompt: 'A recomendação é inicial e não substitui uma inspeção.', key: 'when', choices: ['Solicitar uma inspeção gratuita', 'Receber orientação para seguir', 'Ainda estou reunindo informações'] },
  ];
  const current = questions[step];
  const selected = answers[current?.key];
  const result = useMemo(() => {
    const found = answers.pest || '';
    if (found.includes('Ratos')) return services[2];
    if (found.includes('Cupins')) return services[4];
    if (found.includes('Baratas')) return services[1];
    if (found.includes('Moscas') || found.includes('mosquitos')) return services[1];
    if (found.includes('Aranhas')) return services[7];
    if (found.includes('Pulgas')) return services[6];
    if (found.includes('Traças')) return services[8];
    if (found.includes('Pássaros')) return services[3];
    if (found.includes('caixa')) return services[9];
    if (found.includes('ar-condicionado')) return services[10];
    if (found.includes('sanitizar')) return services[11];
    return services[0];
  }, [answers.pest]);
  const urgency = (answers.pest || '').match(/Ratos|Aranhas|escorpiões/i) ? 'Atenção prioritária' : 'Pode ser planejado';
  useEffect(() => {
    if (!open) return;
    const prior = document.activeElement;
    const dialog = dialogRef.current;
    const focusable = () => [...(dialog?.querySelectorAll('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])') || [])];
    focusable()[0]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
      if (e.key !== 'Tab') return;
      const items = focusable(); if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prior?.focus?.(); };
  }, [open, setOpen]);
  const reset = () => { setStep(0); setAnswers({}); };
  if (!open) return null;
  return <div className="quiz-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
    <section ref={dialogRef} className="quiz-dialog" role="dialog" aria-modal="true" aria-labelledby="quiz-title" tabIndex={-1}>
      <button className="dialog-close" type="button" aria-label="Fechar diagnóstico" onClick={() => setOpen(false)}>×</button>
      <div className="quiz-kicker"><span>N. SERVIÇOS</span><span>DIAGNÓSTICO INICIAL</span></div>
      {step < questions.length ? <>
        <div className="quiz-progress"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
        <span className="quiz-step-label">ETAPA 0{step + 1} / 04</span><h2 id="quiz-title">{current.title}</h2><p>{current.prompt}</p>
        <div className="quiz-options">{current.choices.map((choice) => <button type="button" key={choice} className={`quiz-option ${selected === choice ? 'quiz-option-selected' : ''}`} onClick={() => setAnswers({ ...answers, [current.key]: choice })} aria-pressed={selected === choice}>{choice}<span>{selected === choice ? '✓' : '↗'}</span></button>)}</div>
        <div className="quiz-controls">{step > 0 ? <button type="button" className="text-button" onClick={() => setStep(step - 1)}>← Voltar</button> : <button type="button" className="text-button" onClick={reset}>Reiniciar</button>}<button type="button" className="button" disabled={!selected} onClick={() => setStep(step + 1)}>Continuar <span aria-hidden="true">→</span></button></div>
      </> : <>
        <span className="quiz-step-label">SUGESTÃO INICIAL</span><h2 id="quiz-title">Um próximo passo para você considerar.</h2>
        <div className="quiz-result"><span>COM BASE NAS SUAS RESPOSTAS</span><span className="quiz-urgency">Urgência inicial: <strong>{urgency}</strong></span><strong>{result.title}</strong><p>{result.description}</p><span className="quiz-caveat">Uma orientação inicial, não um diagnóstico técnico. A inspeção gratuita é o próximo passo para avaliar o local.</span></div>
        <div className="quiz-controls"><button type="button" className="text-button" onClick={reset}>Refazer diagnóstico</button><a className="button button-outline" href={withBase(result.path)}>Ver serviço <span aria-hidden="true">↗</span></a><a className="button" href={wa(serviceMessage(result.title, `Local: ${answers.local || 'a informar'}. Sinais: ${answers.pest || 'a informar'}. Área: ${answers.area || 'a informar'}. Próximo passo: ${answers.when || 'a definir'}.`))} target="_blank" rel="noreferrer">Continuar pelo WhatsApp <span aria-hidden="true">↗</span></a></div>
      </>}
    </section>
  </div>;
}

function CalendarSection() {
  const [activeMonth, setActiveMonth] = useState(() => new Date().getMonth());
  return <section className="calendar-section section-pad" id="calendario"><div className="wrap">
    <div className="calendar-heading"><SectionHeading eyebrow="CALENDÁRIO DE PRAGAS" title="A rotina muda com a estação." description="Uma referência estimada para o sul de Santa Catarina ajuda a planejar a observação e a prevenção ao longo do ano."/><div className="month-select-wrap"><label htmlFor="month-select">SELECIONE UM MÊS</label><select id="month-select" value={activeMonth} onChange={(e) => setActiveMonth(Number(e.target.value))}>{months.map((month, i) => <option value={i} key={month}>{month}</option>)}</select></div></div>
    <div className="season-tip"><span className="eyebrow"><i/> ORIENTAÇÃO PARA {months[activeMonth].toUpperCase()}</span><h3>Observe o ambiente ao longo de {monthsLong[activeMonth]}.</h3><p>{seasonalTips[Math.floor(activeMonth / 3)]}</p><p>As condições variam conforme o local. A inspeção gratuita ajuda a avaliar sinais e necessidades do seu ambiente.</p><div className="season-pests">{pestData.map((p) => <a href={withBase(`/pragas/${p.slug}/`)} key={p.name}>{p.name}<span aria-hidden="true">↗</span></a>)}</div></div>
    <p className="calendar-disclaimer">Orientações gerais de observação; não indicam incidência, infestação ou previsão de ocorrência.</p>
  </div></section>;
}

function MethodSection() {
  const methods = [
    { id: 'ratos', number: 'A', label: 'EXEMPLO · DESRATIZAÇÃO', title: 'Entender os sinais antes de definir o manejo.', text: 'A avaliação considera os sinais observados, o local e as condições do ambiente. A proposta descreve o manejo a executar e as orientações pertinentes.', steps: ['Contato e descrição da ocorrência', 'Inspeção gratuita e documentada', 'Proposta formal e agendamento', 'Execução e assistência no período contratado'] },
    { id: 'sanitizacao', number: 'B', label: 'EXEMPLO · SANITIZAÇÃO', title: 'Escolher a forma de aplicação para o ambiente.', text: 'A sanitização pode ocorrer por pulverização ou nebulização, conforme a necessidade e a viabilidade técnica, com amônia quaternária de 5ª geração.', steps: ['Avaliação do espaço', 'Definição entre pulverização ou nebulização', 'Aplicação do procedimento acordado', 'Reocupação após 15 a 20 minutos'] },
  ];
  const [active, setActive] = useState('ratos');
  const method = methods.find((item) => item.id === active);
  return <section className="method-section section-pad" id="metodo"><div className="wrap method-grid">
    <div><SectionHeading eyebrow="NOSSO MÉTODO" title="Clareza em cada etapa." description="A orientação começa pelo ambiente e termina com um plano explicado, não por uma receita única."/><div className="method-switch" role="tablist" aria-label="Exemplos de método">{methods.map((item) => <button type="button" role="tab" aria-selected={active === item.id} className={active === item.id ? 'method-tab-active' : ''} onClick={() => setActive(item.id)} key={item.id}><span>{item.number}</span>{item.label}</button>)}</div></div>
    <div className="method-detail" role="tabpanel"><span className="method-label">{method.label}</span><h3>{method.title}</h3><p>{method.text}</p><ol>{method.steps.map((s, i) => <li key={s}><i>{String(i + 1).padStart(2, '0')}</i>{s}</li>)}</ol><Button href={wa(serviceMessage(method.id === 'ratos' ? 'desratização' : 'sanitização de ambientes'))}>Perguntar sobre este serviço</Button></div>
  </div></section>;
}

function RequestCalculator() {
  const [form, setForm] = useState({ property: '', service: '', size: '', timing: '', city: '' });
  const [touched, setTouched] = useState(false);
  const complete = Boolean(form.property && form.service && form.size && form.timing && form.city.trim());
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const message = serviceMessage(form.service || 'um serviço', `Imóvel: ${form.property || 'a definir'}. Área aproximada: ${form.size || 'a informar'}. Prazo: ${form.timing || 'a combinar'}. Cidade: ${form.city.trim() || 'a informar'}.`);
  return <section className="calculator-section section-pad" id="orcamento"><div className="wrap calculator-shell">
    <div className="calculator-intro"><span className="eyebrow eyebrow-light"><i/> PEDIDO DE ORÇAMENTO</span><h2>Conte-nos o que precisa.<br/><em>Sem estimativa de preço.</em></h2><p>Com essas informações, podemos entender o contexto e combinar uma inspeção gratuita. O orçamento é formal, por escrito e sem compromisso.</p><div className="calculator-guarantee"><i>✓</i><span>Inspeção gratuita, documentada<br/>e adequada à sua rotina.</span></div></div>
    <form className="request-form" onSubmit={(e) => { e.preventDefault(); setTouched(true); if (complete) window.open(wa(message), '_blank', 'noopener,noreferrer'); }}>
      <div className="form-topline"><span>CALCULADORA DE SOLICITAÇÃO</span></div>
      <div className="form-fields">
        <label>Tipo de imóvel<select value={form.property} onChange={set('property')} required><option value="">Escolha o ambiente</option>{['Residência','Escola','Comércio','Indústria','Unidade de saúde','Hotel, motel, pousada ou clube','Transporte','Armazém ou supermercado','Padaria','Porto ou entreposto','Granja','Outro'].map((item)=><option key={item}>{item}</option>)}</select></label>
        <label>Serviço de interesse<select value={form.service} onChange={set('service')} required><option value="">Selecione um serviço</option>{services.map((item)=><option key={item.title}>{item.title}</option>)}</select></label>
        <label>Tamanho aproximado<select value={form.size} onChange={set('size')} required><option value="">Selecione uma faixa</option>{['Até 100 m²','101 a 300 m²','301 a 1.000 m²','Mais de 1.000 m²','Não sei informar'].map((item)=><option key={item}>{item}</option>)}</select></label>
        <label>Prazo desejado<select value={form.timing} onChange={set('timing')} required><option value="">Quando gostaria?</option>{['Assim que possível','Nesta semana','Nas próximas semanas','A combinar'].map((item)=><option key={item}>{item}</option>)}</select></label>
        <label className="city-field">Cidade<input value={form.city} onChange={set('city')} placeholder="Digite sua cidade" required autoComplete="address-level2"/></label>
      </div>
      <div className="form-summary" aria-live="polite"><span>RESUMO DO PEDIDO</span><p>{form.service || 'Serviço'} · {form.property || 'Imóvel'} · {form.size || 'Tamanho'} · {form.timing || 'Prazo'} · {form.city || 'Cidade'}</p></div>
      {touched && !complete && <p className="form-error">Preencha os cinco campos para montar sua solicitação.</p>}
      <button className="button form-submit" type="submit">Preparar mensagem no WhatsApp <span aria-hidden="true">↗</span></button>
      <p className="form-smallprint">Não calculamos preços neste site. A equipe prepara uma proposta após a inspeção.</p>
    </form>
  </div></section>;
}

function TankComparison() {
  const [split, setSplit] = useState(52);
  return <section className="comparison-section section-pad" id="comparacao"><div className="wrap comparison-layout">
    <div><SectionHeading eyebrow="HIGIENIZAÇÃO TÉCNICA" title="Mais cuidado com a água que faz parte da sua rotina." description="A limpeza e desinfecção de caixas d’água são serviços da N. Serviços. Compare as duas ilustrações movendo o controle."/><Button href={wa(serviceMessage('limpeza e desinfecção de caixa d’água'))} className="button-outline">Consultar higienização de caixa d’água</Button></div>
    <div className="tank-compare" style={{ '--split': `${split}%` }}>
      <div className="tank-frame"><div className="tank-side tank-before"><span className="tank-label">ANTES · ILUSTRAÇÃO</span><TankDrawing dirty/><span className="tank-caption">Representação ilustrativa</span></div><div className="tank-side tank-after"><span className="tank-label">DEPOIS · ILUSTRAÇÃO</span><TankDrawing/><span className="tank-caption">Representação ilustrativa</span></div>
        <div className="compare-divider" aria-hidden="true"><i>↔</i></div><input aria-label="Deslize para comparar as ilustrações antes e depois da higienização" type="range" min="5" max="95" value={split} onChange={(e) => setSplit(Number(e.target.value))}/>
      </div><p className="illustration-disclaimer">Ilustrações esquemáticas para explicar a comparação; não são fotos de clientes nem comprovação de resultado.</p>
    </div>
  </div></section>;
}
function TankDrawing({ dirty = false }) {
  return <svg className={`tank-drawing ${dirty ? 'tank-dirty' : ''}`} viewBox="0 0 300 230" role="img" aria-label={dirty ? 'Representação ilustrativa de um reservatório antes da higienização' : 'Representação ilustrativa de um reservatório após a higienização'}>
    <path className="tank-outline" d="M63 61h174v115a19 19 0 0 1-19 19H82a19 19 0 0 1-19-19z"/><path className="tank-top" d="M55 59a95 14 0 0 1 190 0"/><path className="tank-water" d="M66 130a87 10 0 0 1 168 0v45a13 13 0 0 1-13 13H79a13 13 0 0 1-13-13z"/><path className="tank-waterline" d="M67 130a87 10 0 0 1 167 0"/>
    {dirty && <g className="tank-deposit"><circle cx="106" cy="173" r="7"/><circle cx="153" cy="180" r="4"/><circle cx="206" cy="169" r="6"/><path d="M70 151l13 3m122 9 21-4M130 140l-4 9"/></g>}
    <path className="tank-detail" d="M150 60V43h44m-21-8h43v9"/><circle className="tank-reflection" cx="86" cy="91" r="5"/>
  </svg>;
}

function AboutSection() {
  return <section className="about-section section-pad" id="quem-somos"><div className="wrap about-layout">
    <div className="about-mark"><Wordmark/><span className="about-est">FUNDADA EM <strong>2004</strong></span></div>
    <div className="about-copy"><SectionHeading eyebrow="QUEM SOMOS" title="Experiência que cuida do que importa." description="A N. Serviços de Conservação Patrimonial LTDA atua com controle de pragas e higienização técnica desde 2004."/><p>Nosso compromisso é proteger o patrimônio e a saúde do ser humano com respeito às pessoas e à natureza, segurança e qualidade em cada atendimento.</p>
      <div className="values-list"><span><i>01</i> Pessoas em primeiro lugar</span><span><i>02</i> Segurança inegociável</span><span><i>03</i> Respeito à natureza e ao ser humano</span><span><i>04</i> Competência, qualidade e responsabilidade</span><span><i>05</i> Ética, inovação e paixão pelo trabalho</span></div>
      <a href="https://goo.gl/maps/q1h4Gr1bEMuT2wWw6" target="_blank" rel="noreferrer" className="address-link"><span className="pin">⌖</span><span>Sede em Tubarão<br/><strong>Rua Germano Kuerten, 179 · Humaitá de Cima</strong></span><span aria-hidden="true">↗</span></a>
    </div>
  </div></section>;
}

function SegmentsSection() {
  return <section className="segments-section section-pad"><div className="wrap"><div className="segments-head"><SectionHeading eyebrow="ONDE ATUAMOS" title="Um só cuidado. Muitos ambientes." description="Atuação em 13 segmentos, com avaliação de cada espaço e da necessidade de quem usa o local."/><div className="segment-tally"><strong>13</strong><span>segmentos<br/>atendidos</span></div></div><div className="segments-list">{sectors.map((sector, i)=><span key={sector}><i>{String(i+1).padStart(2,'0')}</i>{sector}<span className="segment-plus">+</span></span>)}</div></div></section>;
}

const faqs = [
  ['A inspeção tem custo?', 'Não. A inspeção do local é gratuita, documentada e serve de base para preparar um orçamento formal por escrito, sem compromisso.'],
  ['Como funciona o orçamento?', 'Após entender a necessidade e inspecionar o local, a equipe encaminha uma proposta formal por escrito. Não publicamos preços neste site.'],
  ['Quais formas de contratação existem?', 'O serviço pode ser contratado de forma pontual ou por contrato de assistência integral, com período mínimo de seis meses.'],
  ['Há atendimento depois do serviço?', 'A N. Serviços oferece assistência técnica durante o período contratado, conforme o serviço e as condições acordadas.'],
  ['Quais produtos são utilizados?', 'Utilizamos produtos domissanitários de fabricantes como Syngenta, Bayer e BASF, registrados no Ministério da Saúde/Anvisa. A aplicação e as orientações são definidas para cada serviço.'],
  ['A N. Serviços faz retirada de pássaros ou morcegos?', 'Atuamos na prevenção contra o acesso de pássaros e morcegos. Este serviço não inclui retirada.'],
  ['Onde fica a sede?', 'A sede está na Rua Germano Kuerten, 179, Humaitá de Cima, Tubarão/SC, CEP 88708-031.'],
];
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return <><JsonLd data={faqSchema}/><section className="faq-section section-pad" id="duvidas"><div className="wrap faq-layout"><div><SectionHeading eyebrow="PERGUNTAS FREQUENTES" title="Informação clara também faz parte do serviço." description="Respondemos às dúvidas mais comuns sobre nossos serviços e atendimento."/><Button href={wa()}>Fale com nossa equipe</Button></div><div className="faq-list">{faqs.map(([question, answer], i)=><div className={`faq-item ${openIndex === i ? 'faq-item-open' : ''}`} key={question}><button type="button" aria-expanded={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? -1 : i)}><span><i>{String(i+1).padStart(2,'0')}</i>{question}</span><b aria-hidden="true">{openIndex === i ? '−' : '+'}</b></button>{openIndex === i && <div className="faq-answer"><p>{answer}</p></div>}</div>)}</div></div></section></>;
}

function FranchiseSection() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', city: '', email: '', phone: '', experience: '' });
  const complete = form.name.trim() && form.city.trim() && form.phone.trim();
  const msg = `Olá! Tenho interesse em saber sobre a franquia da N. Serviços. Nome: ${form.name}. Cidade: ${form.city}. E-mail: ${form.email || 'não informado'}. Telefone: ${form.phone}. Experiência: ${form.experience || 'prefiro conversar'}.`;
  return <section className="franchise-section section-pad" id="franquia"><div className="wrap franchise-layout"><div><span className="eyebrow eyebrow-light"><i/> FRANQUIA</span><h2>Comece com a experiência de uma empresa fundada em 2004.</h2><p>Conheça a possibilidade de levar os serviços da N. Serviços a um novo território. Conversamos sobre o modelo, os processos e os próximos passos, sem prometer retorno financeiro.</p><button className="button button-light" type="button" onClick={() => setOpen(!open)}>{open ? 'Fechar formulário' : 'Tenho interesse'} <span aria-hidden="true">↗</span></button></div><div className="franchise-note"><span>UM PRIMEIRO CONTATO</span><strong>Você compartilha o seu interesse. Nossa equipe conversa com você sobre os detalhes.</strong><i>Sem promessa de resultados financeiros.</i></div></div>
    {open && <form className="franchise-form wrap" onSubmit={(e)=>{e.preventDefault();if(complete)window.open(wa(msg),'_blank','noopener,noreferrer')}}><h3>Conte um pouco sobre você</h3><div><label>Nome<input required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/></label><label>Cidade de interesse<input required value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})}/></label><label>E-mail<input type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/></label><label>Telefone<input required type="tel" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})}/></label><label className="experience-field">Experiência (opcional)<input value={form.experience} onChange={(e)=>setForm({...form,experience:e.target.value})}/></label></div><button className="button" disabled={!complete}>Enviar interesse pelo WhatsApp <span aria-hidden="true">↗</span></button></form>}
  </section>;
}

function EmergencyDialog({ open, setOpen }) {
  const [selected, setSelected] = useState('Escorpião');
  useEffect(() => { if (!open) return; const onKey = (e) => { if(e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [open, setOpen]);
  if (!open) return null;
  return <div className="emergency-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)setOpen(false)}}><section className="emergency-dialog" role="dialog" aria-modal="true" aria-labelledby="emergency-title"><button type="button" className="dialog-close" aria-label="Fechar modo emergência" onClick={()=>setOpen(false)}>×</button><span className="eyebrow"><i/> ORIENTAÇÃO PARA SITUAÇÕES URGENTES</span><h2 id="emergency-title">Priorize a sua segurança.</h2><p className="emergency-lede">Se houver risco imediato à saúde, acione o serviço de emergência. O site não substitui assistência profissional de emergência.</p><div className="emergency-tabs" role="tablist" aria-label="Selecione a situação">{Object.keys(emergencyTips).map((item)=><button role="tab" aria-selected={selected===item} className={selected===item?'emergency-tab-active':''} key={item} onClick={()=>setSelected(item)}>{item}</button>)}</div><div className="emergency-advice" role="tabpanel"><strong>{selected}</strong><p>{emergencyTips[selected]}</p></div><div className="emergency-numbers"><a href="tel:192"><span>SAMU</span><strong>192</strong></a><a href="tel:193"><span>BOMBEIROS</span><strong>193</strong></a></div><p className="emergency-foot">Para agendar uma inspeção da N. Serviços, entre em contato durante o horário de atendimento.</p></section></div>;
}

function Home({ onStart }) {
  return <><Hero onStart={onStart}/><TrustStrip/><ServicesSection/><RadarSection/><QuizIntro onStart={onStart}/><CalendarSection/><MethodSection/><RequestCalculator/><TankComparison/><HowToHire/><AboutSection/><SegmentsSection/><FAQSection/><FranchiseSection/><FinalCTA/></>;
}
function QuizIntro({ onStart }) {
  return <section className="quiz-intro section-pad" id="diagnostico"><div className="wrap quiz-intro-inner"><div><span className="eyebrow eyebrow-light"><i/> ORIENTAÇÃO INICIAL</span><h2>Não sabe qual serviço pode ajudar?</h2><p>Responda a quatro perguntas para receber uma sugestão inicial e uma mensagem pronta para conversar com nossa equipe.</p></div><button type="button" onClick={onStart} className="diagnostic-round"><span>04</span><b>PERGUNTAS<br/>RÁPIDAS</b><i aria-hidden="true">↗</i></button></div></section>;
}
function FinalCTA() {
  return <section className="final-cta"><div className="wrap final-cta-inner"><div><span>O PRÓXIMO PASSO COMEÇA POR UMA CONVERSA.</span><h2>Conte o que está acontecendo no seu ambiente.</h2></div><Button href={wa()}>Falar com a N. Serviços</Button></div></section>;
}

function ServicePage({ page }) {
  const index = servicePages.findIndex((x) => x.slug === page.slug);
  const steps = [['01','Contato','Conte o que observou e quais ambientes estão envolvidos.'],['02','Inspeção gratuita','A equipe avalia e documenta a necessidade do local.'],['03','Orçamento formal','Receba uma proposta por escrito, sem compromisso.'],['04','Agendamento e execução','O horário é combinado com a rotina do cliente.'],['05','Assistência técnica','Atendimento durante o período contratado.']];
  const related = servicePages.filter((x) => x.slug !== page.slug && x.category === page.category).slice(0,2);
  const specialSafety = page.slug === 'aranhas-e-escorpioes' || page.slug === 'desratizacao';
  return <div className="service-page"><JsonLd data={breadcrumbSchema(page.title, `/servicos/${page.slug}/`)}/><JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: page.title, serviceType: page.title, description: page.description, areaServed: { '@type': 'City', name: 'Tubarão' }, provider: { '@type': 'PestControlService', name: 'N. Serviços de Conservação Patrimonial LTDA', telephone: '+554836280047', url: SITE_URL + '/' } }}/><section className="service-hero"><div className="wrap"><div className="breadcrumb"><a href={withBase('/')}>Início</a><span>/</span><a href={withBase('/#servicos')}>Serviços</a><span>/</span><span>{page.title}</span></div><div className="service-hero-grid"><div><span className="eyebrow"><i/> {page.category.toUpperCase()}</span><h1>{page.headline}</h1><p>{page.intro}</p><div className="hero-actions"><Button href={wa(serviceMessage(page.title,'Gostaria de solicitar uma inspeção gratuita e documentada.'))}>Solicitar inspeção gratuita</Button><Button className="button-outline" href="#etapas">Como funciona <span className="play-symbol">↓</span></Button></div><div className="service-hero-facts"><span>Desde 2004</span><span>Inspeção gratuita e documentada</span><span>Proposta formal por escrito</span></div></div><div className="service-hero-card"><div className="inspection-illustration"><span className="scan-ring"/><span className="scan-target">N.</span><span className="scan-dot scan-dot-one"/><span className="scan-dot scan-dot-two"/><span className="scan-dot scan-dot-three"/></div><span className="card-eyebrow">AVALIAÇÃO DO AMBIENTE</span><strong>Observar.<br/>Inspecionar.<br/>Orientar.</strong><span className="mini-rule"/><p>Uma avaliação gratuita para entender as condições do seu ambiente.</p></div></div></div></section>
  <section className="service-intro section-pad"><div className="wrap service-intro-grid"><div className="service-index">{String(index+1).padStart(2,'0')}<span>/</span>12</div><div><SectionHeading eyebrow="SOBRE O SERVIÇO" title={page.title} description={page.intro}/><p>{page.context}</p><p>{page.care}</p></div></div></section>
  <section className="service-safety"><div className="wrap safety-inner"><div><span className="eyebrow eyebrow-light"><i/> ORIENTAÇÃO ANTES DA VISITA</span><h2>{specialSafety?'Segurança em primeiro lugar.':'Prepare as informações sobre o ambiente.'}</h2></div><div><p>{page.tip}</p>{specialSafety && <p>Em caso de picada, mordida ou arranhão, procure atendimento médico imediatamente, principalmente para crianças. Em emergência, ligue para o SAMU 192. Para risco imediato no local, Bombeiros 193.</p>}<p>Produtos domissanitários de fabricantes como Syngenta, Bayer e BASF, registrados no Ministério da Saúde/Anvisa, são utilizados conforme o serviço e as orientações da equipe.</p></div></div></section>
  <section className="service-flow section-pad" id="etapas"><div className="wrap"><SectionHeading eyebrow="COMO CONTRATAR" title="Cinco etapas, com você informado." description="Da primeira conversa à assistência técnica, o processo é explicado antes da execução."/><div className="service-flow-grid">{steps.map(([n,t,p])=><div className="service-flow-card reveal" key={n}><span>{n}</span><i aria-hidden="true">↗</i><h3>{t}</h3><p>{p}</p></div>)}</div></div></section>
  <section className="service-options section-pad"><div className="wrap service-options-grid"><div><SectionHeading eyebrow="FORMAS DE CONTRATAR" title="Serviço pontual ou assistência integral." description="A modalidade é alinhada à necessidade e descrita por escrito."/><p>O contrato integral tem prazo mínimo de seis meses. A assistência técnica é oferecida durante o período contratado.</p></div><div className="service-option-cards"><article><span>01</span><h3>Serviço pontual</h3><p>Proposta e execução ajustadas à solicitação.</p></article><article><span>02</span><h3>Assistência integral</h3><p>Contrato formal com prazo mínimo de seis meses.</p></article></div></div></section>
  <section className="service-cta"><div className="wrap service-cta-inner"><div><span>INSPEÇÃO GRATUITA E DOCUMENTADA</span><h2>Vamos avaliar o seu ambiente?</h2><p>A proposta é formal, por escrito e sem compromisso.</p></div><Button href={wa(serviceMessage(page.title,'Gostaria de combinar uma inspeção gratuita e documentada.'))}>Solicitar inspeção ↗</Button></div></section>
  <section className="related-services section-pad"><div className="wrap"><div className="related-row"><div><span className="eyebrow"><i/> CONTEÚDO RELACIONADO</span><h2>Saiba mais sobre as pragas.</h2><p>Consulte nossas fichas de orientação e conheça outros serviços.</p></div><a href={withBase('/#diagnostico')} className="related-link">Fazer diagnóstico ↗</a></div><div className="season-pests">{related.map((x)=><a href={withBase(`/servicos/${x.slug}/`)} key={x.slug}>{x.title}<span>↗</span></a>)}</div></div></section><FinalCTA/></div>;
}

function PestPage({ page }) {
  const service = servicePages.find((x) => x.slug === page.serviceSlug);
  return <div className="service-page"><JsonLd data={breadcrumbSchema(page.name, `/pragas/${page.slug}/`)}/><section className="service-hero"><div className="wrap"><div className="breadcrumb"><a href={withBase('/')}>Início</a><span>/</span><a href={withBase('/#radar')}>Pragas</a><span>/</span><span>{page.name}</span></div><div className="service-hero-grid"><div><span className="eyebrow"><i/> CENTRAL DE PRAGAS</span><h1>{page.name}: <em>o que observar e como agir.</em></h1><p>{page.description}</p><div className="hero-actions"><Button href={wa(serviceMessage(service?.title || 'manejo integrado de pragas',`Ocorrência relacionada a ${page.name.toLowerCase()}.`))}>Pedir orientação</Button><Button className="button-outline" href={withBase(`/servicos/${page.serviceSlug}/`)}>Ver serviço indicado</Button></div></div><div className="service-hero-card"><div className="inspection-illustration"><span className="scan-ring"/><span className="scan-target">N.</span><span className="scan-dot scan-dot-one"/><span className="scan-dot scan-dot-two"/></div><span className="card-eyebrow">ORIENTAÇÃO INICIAL</span><strong>Observe.<br/>Mantenha distância.<br/>Conte à equipe.</strong><span className="mini-rule"/><p>A inspeção gratuita ajuda a avaliar o local.</p></div></div></div></section><section className="service-intro section-pad"><div className="wrap service-intro-grid"><div className="service-index">INFO<span>/</span>10</div><div><SectionHeading eyebrow="SINAIS OBSERVADOS" title={`O que observar sobre ${page.name.toLowerCase()}`} description={page.signs}/><p>Ao entrar em contato, informe os ambientes e as circunstâncias em que percebeu os sinais. Esses detalhes ajudam a equipe a preparar a inspeção do local.</p></div></div></section><section className="service-safety"><div className="wrap safety-inner"><div><span className="eyebrow eyebrow-light"><i/> COMO AGIR</span><h2>Cuide da segurança e evite contato direto.</h2></div><div><p>{page.action}</p><p>Se houver emergência médica, procure atendimento. O site não substitui avaliação de profissionais de saúde ou de emergência.</p></div></div></section><section className="service-cta"><div className="wrap service-cta-inner"><div><span>SERVIÇO RELACIONADO</span><h2>{service?.title}</h2><p>{service?.description}</p></div><Button href={withBase(`/servicos/${page.serviceSlug}/`)}>Conhecer o serviço ↗</Button></div></section><FinalCTA/></div>;
}

function InfoPage({ page }) {
  if (page.slug === 'franquia') return <div className="service-page"><section className="service-hero"><div className="wrap"><div className="breadcrumb"><a href={withBase('/')}>Início</a><span>/</span><span>Seja um franqueado</span></div><div className="service-hero-grid"><div><span className="eyebrow"><i/> FRANQUIA</span><h1>Conheça a N. Serviços e converse sobre novos territórios.</h1><p>Desde 2004, atuamos com conservação patrimonial, controle de pragas e higienização técnica. Conte sobre seu interesse e nossa equipe poderá conversar sobre o modelo e os processos.</p></div><div className="service-hero-card"><div className="inspection-illustration"><span className="scan-ring"/><span className="scan-target">N.</span></div><span className="card-eyebrow">PRIMEIRA CONVERSA</span><strong>Modelo.<br/>Processos.<br/>Território.</strong><span className="mini-rule"/><p>Sem promessa de retorno financeiro.</p></div></div></div></section><FranchiseSection/><section className="service-intro section-pad"><div className="wrap"><SectionHeading eyebrow="SOBRE A FRANQUIA" title="Uma conversa para conhecer os próximos passos." description="Compartilhe seu nome, cidade e dados para contato pelo formulário. A mensagem é preparada para envio pelo WhatsApp."/><p>Não fazemos promessas de retorno financeiro. Informações comerciais e condições podem ser conversadas diretamente com a equipe.</p></div></section></div>;
  if (page.slug === 'politica-de-privacidade') return <div className="service-page"><section className="service-hero"><div className="wrap"><div className="breadcrumb"><a href={withBase('/')}>Início</a><span>/</span><span>Política de privacidade</span></div><div className="service-hero-grid"><div><span className="eyebrow"><i/> PRIVACIDADE</span><h1>Como tratamos as informações que você nos envia.</h1><p>Esta página explica o uso dos dados fornecidos nos formulários e links de contato deste site.</p></div><div className="service-hero-card"><span className="card-eyebrow">N. SERVIÇOS</span><strong>Transparência<br/>no contato.</strong><span className="mini-rule"/><p>Você decide se envia a mensagem preparada pelo site.</p></div></div></div></section><section className="service-intro section-pad"><div className="wrap privacy-copy"><SectionHeading eyebrow="POLÍTICA DE PRIVACIDADE" title="Dados informados nos canais de contato" description="Os formulários deste site preparam mensagens para você revisar e enviar pelo WhatsApp. O envio só ocorre quando você escolhe abrir e enviar a mensagem."/><h3>Quais informações podem ser incluídas</h3><p>Nome, cidade, telefone, e-mail, experiência informada ou detalhes sobre o serviço podem aparecer na mensagem, conforme os campos que você preencher. Não envie informações que não sejam necessárias para o contato.</p><h3>Como são usadas</h3><p>As informações da mensagem são destinadas ao contato com a N. Serviços sobre orçamento, inspeção, serviço ou franquia. O WhatsApp é um serviço de terceiros e o tratamento após o envio também segue as políticas desse serviço.</p><h3>Seus pedidos</h3><p>Para dúvidas ou pedidos sobre informações enviadas à N. Serviços, escreva para <a href="mailto:nservicos@nservicos.net">nservicos@nservicos.net</a> ou ligue para <a href="tel:+554836280047">(48) 3628-0047</a>.</p><h3>Atualizações</h3><p>Esta política pode ser atualizada para refletir mudanças nos recursos de contato. Consulte esta página para ler a versão vigente.</p></div></section></div>;
  if (page.slug === 'contato') return <div className="service-page"><section className="service-hero"><div className="wrap"><div className="breadcrumb"><a href={withBase('/')}>Início</a><span>/</span><span>Contato</span></div><div className="service-hero-grid"><div><span className="eyebrow"><i/> FALE CONOSCO</span><h1>Conte o que precisa. Vamos começar pela inspeção.</h1><p>A inspeção é gratuita e documentada. A proposta é formal, por escrito e sem compromisso.</p><div className="hero-actions"><Button href={wa()}>Chamar no WhatsApp</Button><Button className="button-outline" href="tel:+554836280047">Ligar (48) 3628-0047</Button></div></div><div className="service-hero-card"><span className="card-eyebrow">SEDE EM TUBARÃO</span><strong>N. Serviços<br/>Conservação<br/>Patrimonial.</strong><span className="mini-rule"/><p>Rua Germano Kuerten, 179 · Humaitá de Cima · Tubarão/SC · CEP 88708-031</p><a href="https://goo.gl/maps/q1h4Gr1bEMuT2wWw6" target="_blank" rel="noreferrer">Abrir mapa ↗</a></div></div></div></section><section className="service-intro section-pad"><div className="wrap contact-grid"><div><SectionHeading eyebrow="CANAIS DE ATENDIMENTO" title="Fale diretamente com nossa equipe." description="Escolha o canal que preferir para combinar uma inspeção ou tirar dúvidas sobre os serviços."/><p><strong>Telefone:</strong> <a href="tel:+554836280047">(48) 3628-0047</a></p><p><strong>E-mail:</strong> <a href="mailto:nservicos@nservicos.net">nservicos@nservicos.net</a></p><p><strong>WhatsApp:</strong> <a href={wa()}>Enviar mensagem ↗</a></p></div><div className="service-option-cards"><article><span>ENDEREÇO</span><h3>Tubarão/SC</h3><p>Rua Germano Kuerten, 179, Humaitá de Cima, CEP 88708-031.</p></article><article><span>REDES SOCIAIS</span><h3>Acompanhe</h3><p><a href="https://www.instagram.com/nservicostb/" target="_blank" rel="noreferrer">Instagram</a> · <a href="https://www.facebook.com/nservicos/" target="_blank" rel="noreferrer">Facebook</a></p></article></div></div></section></div>;
  return <div className="service-page"><section className="service-intro section-pad"><div className="wrap"><SectionHeading level="h1" eyebrow="QUEM SOMOS" title="Protegemos o patrimônio e a saúde do ser humano." description="A N. Serviços de Conservação Patrimonial LTDA atua desde 2004 com controle de pragas e higienização técnica."/><div className="values-list company-values"><article><span>MISSÃO</span><p>Proteger o patrimônio e a saúde do ser humano.</p></article><article><span>VISÃO</span><p>Ser reconhecida, de forma sustentável, como a melhor controladora de pragas do sul de Santa Catarina.</p></article></div><h3 className="company-values-title">Nossos valores</h3><div className="values-list"><span><i>01</i>Pessoas em primeiro lugar</span><span><i>02</i>Segurança inegociável</span><span><i>03</i>Respeito à natureza e ao ser humano</span><span><i>04</i>Competência e qualidade</span><span><i>05</i>Responsabilidade</span><span><i>06</i>Competitividade ética</span><span><i>07</i>Inovação</span><span><i>08</i>Paixão pelo trabalho</span></div><p>Utilizamos produtos domissanitários de fabricantes como Syngenta, Bayer e BASF, registrados no Ministério da Saúde/Anvisa. Oferecemos assistência técnica durante o período contratado.</p><a className="address-link" href="https://goo.gl/maps/q1h4Gr1bEMuT2wWw6" target="_blank" rel="noreferrer"><span className="pin">⌖</span><span>Sede em Tubarão/SC<br/><strong>Rua Germano Kuerten, 179 · Humaitá de Cima · CEP 88708-031</strong></span><span>↗</span></a></div></section><SegmentsSection/><FinalCTA/></div>;
}

export function App({ url }) {
  const rawPath = url || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const path = BASE && rawPath.startsWith(BASE) ? (rawPath.slice(BASE.length) || '/') : rawPath;
  const normalized = path.endsWith('/') ? path : `${path}/`;
  const route = ROUTES.find((x) => x.path === normalized) || ROUTES[0];
  const service = servicePages.find((x) => normalized === `/servicos/${x.slug}/`);
  const pest = pestPages.find((x) => normalized === `/pragas/${x.slug}/`);
  const info = infoPages.find((x) => normalized === `/${x.slug}/`);
  const [quizOpen, setQuizOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.add('js');
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { nodes.forEach((el)=>el.classList.add('in-view')); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if(entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    nodes.forEach((node)=>observer.observe(node)); return () => observer.disconnect();
  }, [path]);
  useEffect(() => { document.title = route.title; const desc = document.querySelector('meta[name="description"]'); if(desc) desc.content = route.description; const canonical = document.querySelector('link[rel="canonical"]'); if(canonical) canonical.href = `${SITE_ORIGIN}${route.path}`; const ogt=document.querySelector('meta[property="og:title"]');if(ogt)ogt.content=route.title;const ogd=document.querySelector('meta[property="og:description"]');if(ogd)ogd.content=route.description;const ogu=document.querySelector('meta[property="og:url"]');if(ogu)ogu.content=`${SITE_ORIGIN}${route.path}`; }, [route]);
  return <><a className="skip-link" href="#main-content">Pular para o conteúdo</a><Header onEmergency={()=>setEmergencyOpen(true)}/><main id="main-content">{service ? <ServicePage page={service}/> : pest ? <PestPage page={pest}/> : info ? <InfoPage page={info}/> : <Home onStart={()=>setQuizOpen(true)}/>}</main><SiteFooter/><FloatingContact/><Quiz open={quizOpen} setOpen={setQuizOpen}/><EmergencyDialog open={emergencyOpen} setOpen={setEmergencyOpen}/></>;
}
