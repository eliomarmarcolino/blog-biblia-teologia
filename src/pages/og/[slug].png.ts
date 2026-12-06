import type { APIRoute } from 'astro';
import { getPosts, SITE_NAME, SITE_DESCRIPTION } from '../../lib/site';
import { renderOg } from '../../lib/og';

/** Uma imagem por estudo (/og/<slug>.png) + a imagem geral do site (/og/site.png). */
export async function getStaticPaths() {
  const posts = await getPosts();
  return [
    ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, kicker: `Estudo bíblico` } })),
    { params: { slug: 'site' }, props: { title: SITE_NAME, subtitle: SITE_DESCRIPTION, kicker: 'Eliomar Marcolino' } },
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as { title: string; kicker: string; subtitle?: string });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
