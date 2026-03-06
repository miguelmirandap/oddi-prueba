import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import path from 'path';

const locales = ['en', 'es'];

export default getRequestConfig(async ({ locale }) => {
  if (!locale || !locales.includes(locale as string)) notFound();

  
  const msgPath = path.join(process.cwd(), 'src', 'messages', `${locale}.json`);
  const messages = await import(msgPath).then(m => m.default);

  return {
    locale,
    messages
  };
});
