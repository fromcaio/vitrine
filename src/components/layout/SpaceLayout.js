// Layout do espaço público (RF29, RNF05, RNF06; M17): o envoltório `.vitrine-tema` com a aparência
// do dono, o atalho "Pular para o conteúdo", a barra superior (banner), a sidebar da coleção
// corrente (navegação), a área principal (main) e o rodapé (contentinfo). Server Component de
// apresentação: não lê o banco nem conhece o dono; a camada de aplicação entrega tudo por props.
//
// O `themeStyle` (as variáveis das duas paletas, que a camada de aplicação monta com `textColorsOf`) vai ao
// atributo `style` do MESMO elemento da classe `vitrine-tema`: as regras do §5.9 resolvem
// `var(--vitrine-light-*)` ali, onde as variáveis existem. Passa por `safeThemeStyle` antes: só as
// dez variáveis conhecidas, só com valor #RRGGBB.
import { safeThemeStyle } from "@/lib/theme";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

/** Corpo da amostra: duas colunas lado a lado, em qualquer largura; a sidebar tem 4/5 e a faixa do fundo, 1/5. */
const PREVIEW_BODY = "flex flex-1 flex-row";
const PREVIEW_MAIN = "w-1/5 shrink-0 outline-none";

/**
 * @param {object} props
 * @param {Record<string, string> | null} [props.themeStyle] variáveis `--vitrine-light-*` e
 *   `--vitrine-dark-*` da aparência do dono; sem elas valem as paletas padrão do CSS
 * @param {string} props.name nome do espaço (ou do site, no portal)
 * @param {string} props.homeHref início do espaço (`/maria`; `/` no portal)
 * @param {string | null} [props.logoUrl] logo (`/media/<id>`), se houver; sem ele, o logo embutido
 * @param {boolean} [props.showLogo] mostra o logo na barra (padrão); pelo menos um de `showLogo` e
 *   `showName` fica ligado (D-34)
 * @param {boolean} [props.showName] mostra o nome na barra (padrão)
 * @param {string} [props.modeIconPair] par de ícones do botão de modo (`modeIconPair` do site)
 * @param {import("./Navbar").NavbarItem[]} [props.navItems] coleções raiz (`navItemsOf`)
 * @param {import("@/lib/content-tree").ContentNode | null} [props.collection] coleção raiz corrente;
 *   sem ela (início do espaço, portal), não há sidebar
 * @param {string} [props.basePath] prefixo do espaço, sem barra final (`/maria`; "" no portal)
 * @param {string[]} [props.activePath] cadeia de slugs da página corrente
 * @param {{ icon: string, url: string }[] | null} [props.footerLinks] os links do rodapé do dono, na ordem
 *   (RN17; o rodapé não herda: sem a prop, ou vazio, não há rodapé)
 * @param {number} [props.year] ano dos direitos
 * @param {boolean} [props.modeToggle] mostra o seletor do modo de cor e o link "Administração" na
 *   barra (padrão); a pré-visualização omite os dois, porque nela nada é interativo
 * @param {"light" | "dark" | null} [props.modeTogglePreview] só da pré-visualização (com `modeToggle` desligado): a
 *   imagem do botão de modo, no modo da amostra (`Navbar`)
 * @param {string} [props.mainId] id do `<main>`, alvo do atalho; só a pré-visualização o troca, para
 *   não repetir o id da página
 * @param {boolean} [props.preview] amostra da pré-visualização da aparência: o corpo vira DUAS colunas lado a
 *   lado em qualquer largura (a sidebar expandida, com cerca de 80%, e à direita uma faixa VAZIA, de cerca de 20%,
 *   que mostra só o fundo do conteúdo), em vez de empilhar abaixo de `md`; sem a prop é o leiaute real
 * @param {import("react").ReactNode} [props.children] a página (a amostra não tem conteúdo)
 */
export function SpaceLayout({
  themeStyle = null,
  name,
  homeHref,
  logoUrl = null,
  showLogo = true,
  showName = true,
  modeIconPair,
  navItems = [],
  collection = null,
  basePath = "",
  activePath = [],
  footerLinks = null,
  year,
  modeToggle = true,
  modeTogglePreview = null,
  mainId = "conteudo-principal",
  preview = false,
  children,
}) {
  return (
    <div className="vitrine-tema relative flex flex-1 flex-col bg-background text-foreground" style={safeThemeStyle(themeStyle)}>
      {/* Atalho de teclado (WCAG 2.4.1): fica acima da janela até receber o foco. */}
      <a
        href={`#${mainId}`}
        className="absolute top-2 left-2 z-10 -translate-y-20 rounded-md bg-background px-3 py-2 text-sm font-medium text-foreground focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Navbar
        name={name}
        homeHref={homeHref}
        logoUrl={logoUrl}
        showLogo={showLogo}
        showName={showName}
        items={navItems}
        modeToggle={modeToggle}
        adminLink={modeToggle}
        modeIconPair={modeIconPair}
        modeTogglePreview={modeTogglePreview}
      />
      <div className={preview ? PREVIEW_BODY : "flex flex-1 flex-col md:flex-row"}>
        {collection ? <Sidebar collection={collection} basePath={basePath} activePath={activePath} preview={preview} /> : null}
        {/* tabIndex -1: recebe o foco do atalho sem entrar na ordem de tabulação. */}
        <main id={mainId} tabIndex={-1} className={preview ? PREVIEW_MAIN : "min-w-0 flex-1 p-4 outline-none sm:p-6 md:p-8"}>
          {children}
        </main>
      </div>
      <Footer name={name} links={footerLinks} year={year} />
    </div>
  );
}
