export default defineEventHandler((event) => {
  const path = event.path?.split('?')[0];
  if (path === '/projects/darrov' || path === '/projects/darrow') {
    const cookieLocale = getCookie(event, 'i18n_redirected');
    const acceptLang = getHeader(event, 'accept-language') || '';
    const locale =
      cookieLocale === 'en' ||
      (!cookieLocale && acceptLang.toLowerCase().startsWith('en'))
        ? 'en'
        : 'uz';

    return sendRedirect(event, `/${locale}/projects/darrov`, 302);
  }
});
