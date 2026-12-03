const username=(import.meta.env.VITE_TELEGRAM_USERNAME??'').trim().replace(/^@/,'');
export const telegramUrl=/^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(username)?`https://t.me/${username}`:null;
