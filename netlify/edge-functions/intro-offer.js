// Adds the $89 Introductory Facial pop-up script to the static blog pages in public/blog,
// which don't use the Astro BaseLayout. New blog posts get it automatically.
const TAG = '<script src="/intro-offer.js" defer></script>';

export default async (request, context) => {
	const response = await context.next();
	const type = response.headers.get('content-type') || '';
	if (response.status !== 200 || !type.includes('text/html')) return response;

	const html = await response.text();
	const out = html.includes('/intro-offer.js')
		? html
		: html.includes('</head>')
			? html.replace('</head>', `${TAG}</head>`)
			: html + TAG;

	const headers = new Headers(response.headers);
	headers.delete('content-length');
	return new Response(out, { status: response.status, statusText: response.statusText, headers });
};

export const config = { path: ['/blog', '/blog/*'] };
