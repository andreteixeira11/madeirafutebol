/**
 * Raspagem das páginas atuais de competição do site MadeiraFutebol.
 *
 * O site mudou de estrutura (base /competicao/ e regionais em 2.ª fase); este
 * script percorre os slugs atuais (homepage), extrai o título de cada página,
 * o número de jogos e a existência de classificação, para reconstruir o
 * manifesto FPF_COMPETITIONS em expo/utils/fpfCompetitions.ts.
 *
 * Uso: bun scripts/scrape-competitions.ts [slugs.txt]
 * Saída: JSON em stdout e em /tmp/competitions-current.json
 */

import { readFileSync, writeFileSync } from 'node:fs';

const PROXY_BASE = process.env.EXPO_PUBLIC_RORK_FUNCTIONS_URL || 'https://madeirafutebol-backend.rork.app';
const SLUGS_FILE = process.argv[2] ?? '/tmp/slugs.txt';

interface PageReport {
  slug: string;
  status: number;
  title: string;
  games: number;
  hasStandings: boolean;
}

const HTTP_HEADERS: Record<string, string> = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
  Accept: 'text/html,application/xhtml+xml',
};

function extractTitle(html: string): string {
  const match = html.match(/<title>([^<]*)<\/title>/i);
  if (!match) return '';
  return match[1].replace(/\s*-\s*Madeirafutebol.*$/i, '').trim();
}

async function fetchPage(slug: string): Promise<{ status: number; html: string }> {
  const response = await fetch(`${PROXY_BASE}/fpf/page?slug=${encodeURIComponent(slug)}`, {
    method: 'GET',
    headers: { Accept: 'text/html' },
  });
  const html = await response.text();
  return { status: response.status, html };
}

async function main(): Promise<void> {
  const slugs = readFileSync(SLUGS_FILE, 'utf8')
    .split('\n')
    .map((line) => line.trim().replace(/\/$/, ''))
    .filter((line) => line.length > 0);

  console.log(`A processar ${slugs.length} slugs via ${PROXY_BASE}...`);

  const reports: PageReport[] = [];
  let cursor = 0;

  async function worker(): Promise<void> {
    while (cursor < slugs.length) {
      const slug = slugs[cursor++];
      try {
        const { status, html } = await fetchPage(slug);
        const games = (html.match(/fpf-jogo/g) ?? []).length;
        const hasStandings = /fpf-classificacao|fpf-standings/i.test(html);
        reports.push({
          slug,
          status,
          title: status === 200 ? extractTitle(html) : '',
          games,
          hasStandings,
        });
        console.log(`[${reports.length}/${slugs.length}] ${status} ${games} jogos — ${slug}`);
      } catch (error) {
        reports.push({ slug, status: 0, title: '', games: 0, hasStandings: false });
        console.log(`[${reports.length}/${slugs.length}] ERRO ${slug}: ${error instanceof Error ? error.message : error}`);
      }
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  }

  await Promise.all(Array.from({ length: 5 }, () => worker()));
  reports.sort((a, b) => a.slug.localeCompare(b.slug));

  writeFileSync('/tmp/competitions-current.json', JSON.stringify(reports, null, 2));
  console.log(`\nConcluído: ${reports.filter((r) => r.status === 200 && r.games > 0).length} páginas com jogos, guardado em /tmp/competitions-current.json`);
}

main();
