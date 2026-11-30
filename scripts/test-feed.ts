/**
 * Teste de ponta a ponta do feed: percorre todas as competições do manifesto,
 * busca as páginas via proxy, analisa jogos/emblemas/classificação e valida
 * a cobertura do feed por dia.
 *
 * Uso: bun scripts/test-feed.ts
 */

const PROXY_BASE = process.env.EXPO_PUBLIC_RORK_FUNCTIONS_URL || 'https://madeirafutebol-backend.rork.app';

// Manifesto duplicado aqui de forma leve: extraído em tempo de execução
// via import direto do ficheiro TS (bun suporta TS + path alias manual).
const { FPF_COMPETITIONS } = await import('../expo/utils/fpfCompetitions.ts');
const { parseFpfPage, buildFpfMatches } = await import('../expo/utils/fpfParser.ts');

interface CompReport {
  id: number;
  name: string;
  matches: number;
  withLogos: number;
  standingsRows: number;
  standingsLogos: number;
  dates: string[];
}

async function main(): Promise<void> {
  console.log(`A testar ${FPF_COMPETITIONS.length} competições via ${PROXY_BASE}...`);

  const reports: CompReport[] = [];
  let cursor = 0;

  async function worker(): Promise<void> {
    while (cursor < FPF_COMPETITIONS.length) {
      const meta = FPF_COMPETITIONS[cursor++];
      try {
        const response = await fetch(`${PROXY_BASE}/fpf/page?slug=${encodeURIComponent(meta.slug)}`, {
          headers: { Accept: 'text/html' },
        });
        if (!response.ok) {
          reports.push({ id: meta.id, name: meta.name, matches: -1, withLogos: 0, standingsRows: 0, standingsLogos: 0, dates: [] });
          console.log(`[${reports.length}] HTTP ${response.status} — ${meta.name}`);
          continue;
        }

        const html = await response.text();
        const page = parseFpfPage(html);
        const matches = buildFpfMatches(page.rounds, meta.id);
        const withLogos = matches.filter((m) => m.team1_logo && m.team2_logo).length;
        const standingsLogos = page.standings.filter((row) => row.teamLogo).length;
        const dates = [...new Set(matches.map((m) => m.date?.slice(0, 10) ?? 'sem-data'))];

        reports.push({
          id: meta.id,
          name: meta.name,
          matches: matches.length,
          withLogos,
          standingsRows: page.standings.length,
          standingsLogos,
          dates,
        });
        console.log(
          `[${reports.length}] ${matches.length} jogos (${withLogos} c/ emblema) · ${page.standings.length} linhas (${standingsLogos} c/ logo) — ${meta.name}`,
        );
      } catch (error) {
        reports.push({ id: meta.id, name: meta.name, matches: -1, withLogos: 0, standingsRows: 0, standingsLogos: 0, dates: [] });
        console.log(`[${reports.length}] ERRO — ${meta.name}: ${error instanceof Error ? error.message : error}`);
      }
    }
  }

  await Promise.all(Array.from({ length: 5 }, () => worker()));

  const failed = reports.filter((r) => r.matches < 0);
  const total = reports.reduce((acc, r) => acc + Math.max(r.matches, 0), 0);
  const withLogosTotal = reports.reduce((acc, r) => acc + r.withLogos, 0);
  const allDates = new Set(reports.flatMap((r) => r.dates));

  console.log('\n===== RESUMO =====');
  console.log(`Competições: ${reports.length} (${failed.length} falharam)`);
  console.log(`Jogos: ${total} (${withLogosTotal} com emblema completo)`);
  console.log(`Dias distintos no feed: ${allDates.size}`);

  if (failed.length > 0) {
    console.log('\nFALHAS:');
    failed.forEach((f) => console.log(`  - ${f.name} (${f.id})`));
  }

  const withoutLogos = reports.filter((r) => r.matches > 0 && r.withLogos < r.matches);
  if (withoutLogos.length > 0) {
    console.log('\nJOGOS SEM EMBLEMA COMPLETO:');
    withoutLogos.forEach((f) => console.log(`  - ${f.name}: ${f.matches - f.withLogos}/${f.matches}`));
  }
}

main();
