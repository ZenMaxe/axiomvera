export const repo = 'https://github.com/ZenMaxe/axiomvera';
export const base = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;
export const path = (value = '') => base + value.replace(/^\//, '');
export const source = (value = '') => `${repo}/blob/main/${value}`;
export const brand = (name: string) => path(`media/brand/${name}`);
