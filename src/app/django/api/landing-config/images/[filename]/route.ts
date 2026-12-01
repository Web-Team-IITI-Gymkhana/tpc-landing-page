export const dynamic = "force-dynamic";

async function forwardImage(
  request: Request,
  { params }: { params: { filename: string } },
): Promise<Response> {
  const { filename } = params;
  if (!/^[a-f0-9]{32}(?:_[A-Za-z0-9]+)?\.(?:jpg|png|gif|webp)$/.test(filename)) {
    return new Response(null, { status: 404 });
  }

  const djangoUrl = process.env.LANDING_CONFIG_DJANGO_URL;
  if (!djangoUrl) return new Response(null, { status: 503 });

  try {
    const url = new URL(`/django/api/landing-config/images/${filename}`, djangoUrl);
    const upstream = await fetch(url, {
      method: request.method,
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(10000)]),
      redirect: "error",
    });
    if (!upstream.ok) {
      await upstream.body?.cancel();
      return new Response(null, { status: upstream.status === 404 ? 404 : 502 });
    }

    const headers = new Headers();
    for (const name of ["content-type", "content-length", "cache-control", "x-content-type-options"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new Response(upstream.body, { status: upstream.status, headers });
  } catch {
    return new Response(null, { status: 502 });
  }
}

export { forwardImage as GET, forwardImage as HEAD };
