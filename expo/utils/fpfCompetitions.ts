/**
 * Manifesto das competições do site MadeiraFutebol (plugin "FPF Jogos Madeira").
 *
 * Os dados já não estão disponíveis na API antiga (/wp-json/mf/v3/* devolve 404
 * desde a reestruturação do site em novembro de 2026); o site renderiza os
 * jogos/resultados/classificação diretamente no HTML das páginas de competição
 * (/competicao/{slug}/ — singular desde novembro de 2026, a antiga base
 * /competicoes/ passou a dar 404), vindos de resultados.fpf.pt.
 *
 * Este manifesto é agora a fonte da lista de competições, nomes e logos, ligando
 * o ID ao slug da página no site. Os IDs mantêm-se estáveis quando o slug muda
 * de fase (1.ª fase → 2.ª fase), para preservar a identidade no histórico;
 * competições novas recebem IDs na gama 900001+.
 *
 * Reconstruído a 30/11/2026 a partir das 81 páginas /competicao/ listadas no site.
 */

export const FPF_SITE_BASE = 'https://www.madeirafutebol.com';

export interface FpfCompetitionMeta {
  id: number;
  slug: string;
  name: string;
  logo?: string;
}

const AF_MADEIRA_LOGO = 'https://www.madeirafutebol.com/wp-content/uploads/2023/09/afmadeira-32x32.png';

export const FPF_COMPETITIONS: FpfCompetitionMeta[] = [
  // Nacionais / séniores
  { id: 89399, slug: 'liga-portugal-betclic', name: 'Liga Portugal Betclic', logo: 'https://www.madeirafutebol.com/wp-content/uploads/2024/07/Liga-Portugal-Betclic-32x32.png' },
  { id: 71495, slug: 'taca-de-portugal', name: 'Taça de Portugal', logo: 'https://www.madeirafutebol.com/wp-content/uploads/2023/08/tacaplogo-32x32.png' },
  { id: 900001, slug: 'taca-da-liga', name: 'Taça da Liga', logo: AF_MADEIRA_LOGO },
  { id: 2161, slug: 'campeonato-de-portugal-serie-2', name: 'Campeonato de Portugal - Série 2', logo: 'https://www.madeirafutebol.com/wp-content/uploads/2023/08/logocp-32x32.png' },
  { id: 1122, slug: 'liga-bpi', name: 'Campeonato Nacional Feminino BPI', logo: 'https://www.madeirafutebol.com/wp-content/uploads/2023/07/Liga-BPI-32x32.png' },
  { id: 27629, slug: 'liga-next-gen-1a-fase', name: 'Liga Next Gen - 1ª Fase', logo: 'https://www.madeirafutebol.com/wp-content/uploads/2026/08/liga-revelecao-logo-32x32.png' },
  { id: 5702, slug: 'campeonato-nacional-ii-divisao-jun-a-1a-fase-serie-b', name: 'Campeonato Nacional II Divisão Jun.A – 1ª Fase - Série B', logo: 'https://www.madeirafutebol.com/wp-content/uploads/2023/08/junioresiidivisao-32x32.png' },
  { id: 900002, slug: 'campeonato-nacional-sub-17-i-divisao-serie-2', name: 'Campeonato Nacional Sub-17 I Divisão - Série 2', logo: AF_MADEIRA_LOGO },

  // Séniores regionais (futebol 11)
  { id: 73839, slug: 'campeonato-divisao-de-honra', name: 'Campeonato Divisão de Honra', logo: AF_MADEIRA_LOGO },
  { id: 900003, slug: 'campeonato-regional-1-a-divisao-seniores-futebol-11', name: 'Campeonato Regional 1.ª Divisão - Seniores - Futebol 11', logo: AF_MADEIRA_LOGO },
  { id: 900004, slug: 'liga-de-futebol-da-madeira-masters-35', name: 'Liga de Futebol da Madeira - Masters +35', logo: AF_MADEIRA_LOGO },
  { id: 900005, slug: 'taca-da-madeira-masters-35-1-a-fase', name: 'Taça da Madeira - Masters +35 - 1.ª Fase', logo: AF_MADEIRA_LOGO },

  // Futsal
  { id: 900007, slug: 'campeonato-divisao-honra-regional-seniores-1-a-fase-futsal', name: 'Campeonato Divisão Honra Regional - Seniores - 1.ª Fase - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 78306, slug: 'taca-da-madeira-seniores-1-a-fase-futsal', name: 'Taça da Madeira - Seniores - 1.ª Fase - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 102866, slug: 'taca-da-madeira-juniores-1-a-fase-futsal', name: 'Taça da Madeira - Juniores - 1.ª Fase - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 73464, slug: 'taca-da-madeira-juvenis-1-a-fase-futsal', name: 'Taça da Madeira - Juvenis - 1.ª Fase - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900006, slug: 'taca-da-madeira-infantis-1-a-fase-futsal', name: 'Taça da Madeira - Infantis - 1.ª Fase - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 75416, slug: 'campeonato-divisao-honra-regional-iniciados-1-a-fase-futsal', name: 'Campeonato Divisão Honra Regional - Iniciados - 1.ª Fase - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900008, slug: 'torneio-de-abertura-seniores-feminino-futsal', name: 'Torneio de Abertura - Seniores Feminino - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900009, slug: 'torneio-da-madeira-i-benjamins-futsal', name: 'Torneio da Madeira I - Benjamins - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900010, slug: 'torneio-da-madeira-ii-benjamins-futsal', name: 'Torneio da Madeira II - Benjamins - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900011, slug: 'torneio-de-desenvolvimento-i-benjamins-futsal', name: 'Torneio de Desenvolvimento I - Benjamins - Futsal', logo: AF_MADEIRA_LOGO },

  // Supertaças regionais (jogo único, início da época)
  { id: 900012, slug: 'supertaca-regional-seniores-futebol', name: 'Supertaça Regional - Seniores - Futebol', logo: AF_MADEIRA_LOGO },
  { id: 900013, slug: 'supertaca-regional-seniores-futsal', name: 'Supertaça Regional - Seniores - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900014, slug: 'supertaca-regional-seniores-feminina-futebol-11', name: 'Supertaça Regional - Seniores Feminina - Futebol 11', logo: AF_MADEIRA_LOGO },
  { id: 900015, slug: 'supertaca-regional-seniores-femininas-futsal', name: 'Supertaça Regional - Seniores Femininas - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 102305, slug: 'supertaca-regional-juniores-futebol', name: 'Supertaça Regional - Juniores - Futebol', logo: AF_MADEIRA_LOGO },
  { id: 900016, slug: 'supertaca-regional-juniores-futsal', name: 'Supertaça Regional - Juniores - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 102314, slug: 'supertaca-regional-juvenis-futebol', name: 'Supertaça Regional - Juvenis - Futebol', logo: AF_MADEIRA_LOGO },
  { id: 900017, slug: 'supertaca-regional-juvenis-futsal', name: 'Supertaça Regional - Juvenis - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 102319, slug: 'supertaca-regional-iniciados-futebol', name: 'Supertaça Regional - Iniciados - Futebol', logo: AF_MADEIRA_LOGO },
  { id: 900018, slug: 'supertaca-regional-iniciados-futsal', name: 'Supertaça Regional - Iniciados - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900019, slug: 'supertaca-regional-infantis-sub-13', name: 'Supertaça Regional - Infantis SUB-13', logo: AF_MADEIRA_LOGO },
  { id: 900020, slug: 'supertaca-regional-infantis-sub-12', name: 'Supertaça Regional - Infantis SUB-12', logo: AF_MADEIRA_LOGO },
  { id: 900021, slug: 'supertaca-regional-infantis-futsal', name: 'Supertaça Regional - Infantis - Futsal', logo: AF_MADEIRA_LOGO },
  { id: 900022, slug: 'supertaca-regional-benjamins-futsal', name: 'Supertaça Regional - Benjamins - Futsal', logo: AF_MADEIRA_LOGO },

  // Juniores (futebol 11)
  { id: 82224, slug: 'campeonato-divisao-honra-regional-juniores-serie-a', name: 'Campeonato Divisão Honra Regional - Juniores - Série A', logo: AF_MADEIRA_LOGO },
  { id: 102347, slug: 'campeonato-divisao-honra-regional-juniores-serie-b', name: 'Campeonato Divisão Honra Regional - Juniores - Série B', logo: AF_MADEIRA_LOGO },
  { id: 900023, slug: 'campeonato-divisao-honra-regional-2a-fase-juniores-fut-11-serie-a', name: 'Campeonato Divisão Honra Regional - 2ª Fase - Juniores - Fut. 11 - Série A', logo: AF_MADEIRA_LOGO },
  { id: 900024, slug: 'campeonato-divisao-honra-regional-2a-fase-juniores-fut-11-serie-b', name: 'Campeonato Divisão Honra Regional - 2ª Fase - Juniores - Fut. 11 - Série B', logo: AF_MADEIRA_LOGO },
  { id: 71960, slug: 'campeonato-regional-1-a-divisao-juniores-fut-11', name: 'Campeonato Regional 1.ª Divisão - Juniores - Fut.11', logo: AF_MADEIRA_LOGO },
  { id: 900025, slug: 'campeonato-regional-1-a-divisao-juniores-2-a-fase-fut-11', name: 'Campeonato Regional 1.ª Divisão - Juniores - 2.ª Fase - Fut. 11', logo: AF_MADEIRA_LOGO },

  // Juvenis (futebol 11)
  { id: 102368, slug: 'campeonato-divisao-honra-regional-juvenis-1a-fase-serie-a', name: 'Campeonato Divisão Honra Regional - Juvenis - 1ª Fase - Série A', logo: AF_MADEIRA_LOGO },
  { id: 82280, slug: 'campeonato-divisao-honra-regional-juvenis-1a-fase-serie-b', name: 'Campeonato Divisão Honra Regional - Juvenis - 1ª Fase - Série B', logo: AF_MADEIRA_LOGO },
  { id: 900026, slug: 'campeonato-divisao-honra-regional-2a-fase-juvenis-fut-11-serie-a', name: 'Campeonato Divisão Honra Regional - 2ª Fase - Juvenis - Fut. 11 - Série A', logo: AF_MADEIRA_LOGO },
  { id: 900027, slug: 'campeonato-divisao-honra-regional-2a-fase-juvenis-fut-11-serie-b', name: 'Campeonato Divisão Honra Regional - 2ª Fase - Juvenis - Fut. 11 - Série B', logo: AF_MADEIRA_LOGO },
  { id: 72003, slug: 'campeonato-regional-1-a-divisao-juvenis-1a-fase-serie-a', name: 'Campeonato Regional 1.ª Divisão - Juvenis - 1ª Fase - Série A', logo: AF_MADEIRA_LOGO },
  { id: 72050, slug: 'campeonato-regional-1-a-divisao-juvenis-1a-fase-serie-b', name: 'Campeonato Regional 1.ª Divisão - Juvenis - 1ª Fase - Série B', logo: AF_MADEIRA_LOGO },
  { id: 900028, slug: 'campeonato-regional-1-a-divisao-juvenis-2-a-fase-fut-11-serie-a-apuramento-de-campeao', name: 'Campeonato Regional 1.ª Divisão - Juvenis - 2.ª Fase - Fut. 11 - Série A - Ap. de Campeão', logo: AF_MADEIRA_LOGO },
  { id: 900029, slug: 'campeonato-regional-1-a-divisao-juvenis-2-a-fase-fut-11-serie-b-apuramento-do-9-o-ao-14-o-classificado', name: 'Campeonato Regional 1.ª Divisão - Juvenis - 2.ª Fase - Fut. 11 - Série B - Ap. 9.º ao 14.º Classificado', logo: AF_MADEIRA_LOGO },

  // Iniciados (futebol 11)
  { id: 72009, slug: 'campeonato-divisao-honra-regional-iniciados-1a-fase-serie-a', name: 'Campeonato Divisão Honra Regional – Iniciados – 1ª Fase - Série A', logo: AF_MADEIRA_LOGO },
  { id: 72016, slug: 'campeonato-divisao-honra-regional-iniciados-1a-fase-serie-b', name: 'Campeonato Divisão Honra Regional – Iniciados – 1ª Fase - Série B', logo: AF_MADEIRA_LOGO },
  { id: 900030, slug: 'campeonato-divisao-honra-regional-iniciados-2-a-fase-futebol-11-serie-a-ap-campeao', name: 'Campeonato Divisão Honra Regional - Iniciados - 2.ª Fase - Futebol 11 - Série A - Ap. Campeão', logo: AF_MADEIRA_LOGO },
  { id: 900031, slug: 'campeonato-divisao-honra-regional-iniciados-2-a-fase-futebol-11-serie-b-ap-5-o-ao-8-o-classificado', name: 'Campeonato Divisão Honra Regional - Iniciados - 2.ª Fase - Futebol 11 - Série B - Ap. 5.º ao 8.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900032, slug: 'campeonato-divisao-honra-regional-iniciados-2-a-fase-futebol-11-serie-c-ap-9-o-ao-14-o-classificado', name: 'Campeonato Divisão Honra Regional - Iniciados - 2.ª Fase - Futebol 11 - Série C - Ap. 9.º ao 14.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 72025, slug: 'campeonato-regional-1-a-divisao-iniciados-1a-fase-serie-a', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 1ª Fase - Série A', logo: AF_MADEIRA_LOGO },
  { id: 72026, slug: 'campeonato-regional-1-a-divisao-iniciados-1a-fase-serie-b', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 1ª Fase - Série B', logo: AF_MADEIRA_LOGO },
  { id: 82364, slug: 'campeonato-regional-1-a-divisao-iniciados-1a-fase-serie-c', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 1ª Fase - Série C', logo: AF_MADEIRA_LOGO },
  { id: 102842, slug: 'campeonato-regional-1-a-divisao-iniciados-1a-fase-serie-d', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 1ª Fase - Série D', logo: AF_MADEIRA_LOGO },
  { id: 900033, slug: 'campeonato-regional-1-a-divisao-iniciados-2-a-fase-fut-11-serie-a-apuramento-de-campeao', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 2.ª Fase - Fut. 11 - Série A - Ap. de Campeão', logo: AF_MADEIRA_LOGO },
  { id: 900034, slug: 'campeonato-regional-1-a-divisao-iniciados-2-a-fase-fut-11-serie-b-apuramento-do-9-o-ao-14-o-classificado', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 2.ª Fase - Fut. 11 - Série B - Ap. do 9.º ao 14.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900035, slug: 'campeonato-regional-1-a-divisao-iniciados-2-a-fase-fut-11-serie-c', name: 'Campeonato Regional 1.ª Divisão - Iniciados - 2.ª Fase - Fut. 11 - Série C', logo: AF_MADEIRA_LOGO },

  // Infantis (Sub-13 / Sub-12)
  { id: 900036, slug: 'campeonato-divisao-honra-regional-infantis-1-a-fase', name: 'Campeonato Divisão Honra Regional – Infantis – 1.ª Fase', logo: AF_MADEIRA_LOGO },
  { id: 900037, slug: 'sub13-1-a-fase', name: 'Sub13 - 1.ª Fase', logo: AF_MADEIRA_LOGO },
  { id: 900038, slug: 'sub12-1-a-fase', name: 'Sub12 - 1.ª Fase', logo: AF_MADEIRA_LOGO },
  { id: 900039, slug: 'campeonato-divisao-honra-regional-infantis-sub-13-2-a-fase-fut-8-serie-a-apuramento-de-campeao', name: 'Campeonato Divisão Honra Regional - Infantis SUB-13 - 2.ª Fase - Fut. 8 - Série A - Apuramento de Campeão', logo: AF_MADEIRA_LOGO },
  { id: 900040, slug: 'campeonato-divisao-honra-regional-infantis-sub-13-2-a-fase-fut-8-serie-b-apuramento-do-9-o-ao-16-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-13 - 2.ª Fase - Fut. 8 - Série B - Apuramento do 9.º ao 16.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900041, slug: 'campeonato-divisao-honra-regional-infantis-sub-13-2-a-fase-fut-8-serie-c-apuramento-do-17-o-ao-24-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-13 - 2.ª Fase - Fut. 8 - Série C - Apuramento do 17.º ao 24.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900042, slug: 'campeonato-divisao-honra-regional-infantis-sub-13-2-a-fase-fut-8-serie-d-apuramento-do-25-o-ao-31-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-13 - 2.ª Fase - Fut. 8 - Série D - Apuramento do 25.º ao 31.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900043, slug: 'campeonato-divisao-honra-regional-infantis-sub-12-2-a-fase-fut-7-serie-a-apuramento-de-campeao', name: 'Campeonato Divisão Honra Regional - Infantis SUB-12 - 2.ª Fase - Fut. 7 - Série A - Apuramento de Campeão', logo: AF_MADEIRA_LOGO },
  { id: 900044, slug: 'campeonato-divisao-honra-regional-infantis-sub-12-2-a-fase-fut-7-serie-b-apuramento-do-9-o-ao-16-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-12 - 2.ª Fase - Fut. 7 - Série B - Apuramento do 9.º ao 16.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900045, slug: 'campeonato-divisao-honra-regional-infantis-sub-12-2-a-fase-fut-7-serie-c-apuramento-do-17-o-ao-24-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-12 - 2.ª Fase - Fut. 7 - Série C - Apuramento do 17.º ao 24.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900046, slug: 'campeonato-divisao-honra-regional-infantis-sub-12-2-a-fase-fut-7-serie-d-apuramento-do-25-o-ao-35-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-12 - 2.ª Fase - Fut. 7 - Série D - Apuramento do 25.º ao 35.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900047, slug: 'campeonato-divisao-honra-regional-infantis-sub-12-2-a-fase-fut-7-serie-e-apuramento-do-25-o-ao-35-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-12 - 2.ª Fase - Fut. 7 - Série E - Apuramento do 25.º ao 35.º Classificado', logo: AF_MADEIRA_LOGO },
  { id: 900048, slug: 'campeonato-divisao-honra-regional-infantis-sub-12-2-a-fase-fut-7-serie-f-apuramento-do-25-o-ao-35-o-classificado', name: 'Campeonato Divisão Honra Regional - Infantis SUB-12 - 2.ª Fase - Fut. 7 - Série F - Apuramento do 25.º ao 35.º Classificado', logo: AF_MADEIRA_LOGO },

  // Torneios da Madeira (Benjamins)
  { id: 72623, slug: 'torneio-da-madeira-i-benjamins-sub-11', name: 'Torneio da Madeira I - Benjamins SUB-11', logo: AF_MADEIRA_LOGO },
  { id: 72624, slug: 'torneio-da-madeira-ii-benjamins-sub-11-futebol-7', name: 'Torneio da Madeira II - Benjamins SUB-11 - Futebol 7', logo: AF_MADEIRA_LOGO },
  { id: 91454, slug: 'torneio-da-madeira-iii-benjamins-sub-11-futebol-7-serie-a', name: 'Torneio da Madeira III - Benjamins SUB-11 - Futebol 7 - Série A', logo: AF_MADEIRA_LOGO },
  { id: 900049, slug: 'torneio-da-madeira-i-benjamins-sub-10', name: 'Torneio da Madeira I - Benjamins SUB-10', logo: AF_MADEIRA_LOGO },
  { id: 900050, slug: 'torneio-da-madeira-ii-benjamins-sub-10-futebol-7', name: 'Torneio da Madeira II - Benjamins SUB-10 - Futebol 7', logo: AF_MADEIRA_LOGO },
  { id: 900051, slug: 'torneio-da-madeira-iii-benjamins-sub-10-futebol-7', name: 'Torneio da Madeira III - Benjamins SUB-10 - Futebol 7', logo: AF_MADEIRA_LOGO },
];

/**
 * Competições incluídas no feed de resultados (ecrã Resultados, filtro por data).
 * Inclui todas as competições do manifesto — incluindo supertaças — para que
 * nenhum jogo fique de fora de nenhum dia.
 */
export const FPF_RESULTS_FEED_IDS: number[] = FPF_COMPETITIONS.map((item) => item.id);

export function getFpfMetaForId(id: number): FpfCompetitionMeta | null {
  return FPF_COMPETITIONS.find((item) => item.id === id) ?? null;
}

export function getFpfMetaForSlug(slug: string): FpfCompetitionMeta | null {
  return FPF_COMPETITIONS.find((item) => item.slug === slug) ?? null;
}
