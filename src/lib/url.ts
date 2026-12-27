export function withBase(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (!base || base === '') {
    return clean;
  }
  return clean === '/' ? `${base}/` : `${base}${clean}`;
}

export function stripBase(pathname: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  if (base && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}

export type Locale = 'en' | 'hi';

export function localizePath(route: string, locale: Locale): string {
  const normalized = route === '/' ? '/' : route.startsWith('/') ? route : `/${route}`;
  const withoutLocale =
    normalized === '/hi' || normalized === '/hi/'
      ? '/'
      : normalized.startsWith('/hi/')
        ? normalized.slice(3)
        : normalized;

  if (locale === 'hi') {
    return withBase(withoutLocale === '/' ? '/hi/' : `/hi${withoutLocale}`);
  }
  return withBase(withoutLocale);
}
