/**
 * Imagem de compartilhamento (WhatsApp, Facebook, Instagram, Google):
 * 1200x630 PNG na identidade "Noite e ouro", gerada na hora do build.
 * Nada a fazer por estudo: cada post novo ganha a sua sozinho.
 */
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const fontDir = (pkg: string) => path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files');
const fonts = [
  { name: 'Poppins', weight: 700 as const, style: 'normal' as const, data: fs.readFileSync(path.join(fontDir('poppins'), 'poppins-latin-700-normal.woff')) },
  { name: 'Poppins', weight: 600 as const, style: 'normal' as const, data: fs.readFileSync(path.join(fontDir('poppins'), 'poppins-latin-600-normal.woff')) },
  { name: 'Source Serif', weight: 400 as const, style: 'normal' as const, data: fs.readFileSync(path.join(fontDir('source-serif-4'), 'source-serif-4-latin-400-normal.woff')) },
];

const BG = '#16120c';
const GOLD = '#ffc83d';
const TEXT = '#f3ead8';
const MUTED = '#cbbfa6';
const BORDER = '#3a3022';

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

/** Título longo: separa a referência ("Jeremias 29:11") do resto, quando houver. */
function splitTitle(title: string): { ref?: string; rest: string } {
  const m = title.match(/^(.+?\d+:\d+(?:-\d+)?)\s*[:—–]\s*(.+)$/);
  return m ? { ref: m[1], rest: m[2] } : { rest: title };
}

export async function renderOg(opts: { title: string; kicker?: string; subtitle?: string }): Promise<Buffer> {
  const { ref, rest } = splitTitle(opts.title);
  const size = rest.length > 70 ? 50 : rest.length > 45 ? 58 : 66;

  const tree = h(
    'div',
    {
      width: 1200, height: 630, display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', background: BG, padding: '60px 72px',
      borderLeft: `16px solid ${GOLD}`, boxSizing: 'border-box',
    },
    [
      h('div', { display: 'flex', fontFamily: 'Poppins', fontWeight: 600, fontSize: 24, letterSpacing: 6, color: GOLD }, (opts.kicker ?? 'BÍBLIA E TEOLOGIA').toUpperCase()),
      h('div', { display: 'flex', flexDirection: 'column', width: 1040 }, [
        ...(ref ? [h('div', { display: 'flex', fontFamily: 'Poppins', fontWeight: 700, fontSize: 44, color: GOLD, marginBottom: 18 }, ref)] : []),
        h('div', { display: 'flex', fontFamily: 'Poppins', fontWeight: 700, fontSize: size, lineHeight: 1.15, color: TEXT }, rest),
        ...(opts.subtitle ? [h('div', { display: 'flex', fontFamily: 'Source Serif', fontSize: 32, lineHeight: 1.4, color: MUTED, marginTop: 20 }, opts.subtitle)] : []),
      ]),
      h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 1040, borderTop: `2px solid ${BORDER}`, paddingTop: 24 }, [
        h('div', { display: 'flex', width: 90, height: 6, background: GOLD }),
        h('div', { display: 'flex', fontFamily: 'Source Serif', fontSize: 26, color: MUTED }, 'eliomarmarcolino.com.br  ·  @eliomar_marcolino'),
      ]),
    ],
  );

  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg).render().asPng();
}
