# Arquitetura e direção de design — N. Serviços

## Contexto

Site institucional responsivo e mobile-first. A entrega começa pela página inicial completa e uma página própria de serviço como modelo; a expansão para todas as rotas aprovadas ocorrerá depois da revisão da primeira versão.

## Arquitetura técnica

- Vite e React para navegação e componentes interativos.
- Um catálogo de rotas/dados controla títulos, descrições, fichas, links e conteúdo por página.
- HTML pré-renderizado por rota no build para que conteúdo, metadados e links já estejam disponíveis antes da execução de JavaScript.
- Interações no cliente: navegação móvel, radar de ambientes, diagnóstico em etapas, seletor de mês no calendário, etapas de método, calculadora sem preço, comparação ilustrativa, acordeões e painel de emergência.
- Pedidos e diagnóstico abrem o WhatsApp via link com texto contextual; não há coleta de preço nem backend de formulário no protótipo.
- Dados estruturados `LocalBusiness`, metadados por rota e arquivos de rastreamento do site acompanham o catálogo de páginas.

## Design

- **Movimento:** identidade editorial técnico-regional, derivada da presença de campo e da marca oficial, não da identidade visual do site de referência.
- **Princípios:** informação explicável; confiança sem superlativos; orientação útil antes da contratação; consistência entre as páginas.
- **Cores:** azul oficial `#183A8F`, ciano oficial `#1690CB`, vermelho oficial `#D23050`, quase-preto do lettering `#1E120D` e superfícies claras neutras. A amostra da PNG oficial confirmou os três tons e a paleta será vinculada a esses valores.
- **Layout:** faixas editoriais alternadas, painel de chamada e composição modular que mantém os principais botões ao alcance no celular.
- **Motivos:** linhas finas azuis que remetem a plantas/áreas de inspeção, etiquetas funcionais e o traço vermelho do logotipo em poucos pontos.
- **Interações:** cada controle comunica seleção e resultado; nenhuma recomendação implica diagnóstico técnico conclusivo ou preço.
- **Animação:** microtransições e revelação no rolamento onde favorecem a compreensão; animações não bloqueiam conteúdo, respeitam `prefers-reduced-motion` e são limitadas em dispositivos móveis.
- **Tipografia:** Bricolage Grotesque nos títulos e Source Sans 3 no corpo, com fontes alternativas legíveis.
- **Marca:** usar a arte PNG original sem redesenho. Posicionamento: proteção patrimonial e cuidado da saúde com atendimento técnico e próximo. Personalidade: confiável, técnica, familiar.
- **Voz:** direta e acolhedora, sem promessas absolutas nem garantias inventadas. Exemplos: “Protegendo seu patrimônio e a saúde de quem você ama.”; “A inspeção é gratuita e documentada; a proposta é formal, por escrito e sem compromisso.”

## Identidade visual

Ver `brand-spec.md`. O sistema exclui a paleta, os nomes, o mascote e os demais sinais da marca de referência.
