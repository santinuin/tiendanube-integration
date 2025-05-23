export function buildRedirectUri(path: string): string {
    return `${process.env.BASE_URL}/${path}`;
}
