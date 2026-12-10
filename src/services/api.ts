export type Repository = { full_name: string; html_url: string; stargazers_count: number; language: string | null };
const REPOSITORIES = ['facebook/react', 'python/cpython', 'tailwindlabs/tailwindcss'];
export async function fetchRepositories(signal?: AbortSignal): Promise<Repository[]> {
  return Promise.all(REPOSITORIES.map(async name => {
    const response = await fetch(`https://api.github.com/repos/${name}`, {signal, headers:{Accept:'application/vnd.github+json'}});
    if (!response.ok) throw new Error(`GitHub: HTTP ${response.status}`);
    const data: unknown = await response.json();
    if (!data || typeof data !== 'object' || !('full_name' in data) || typeof data.full_name !== 'string' || !('html_url' in data) || typeof data.html_url !== 'string' || !data.html_url.startsWith('https://github.com/') || !('stargazers_count' in data) || typeof data.stargazers_count !== 'number' || !('language' in data) || (data.language !== null && typeof data.language !== 'string')) throw new Error('Resposta inválida da API');
    return {full_name:data.full_name, html_url:data.html_url, stargazers_count:data.stargazers_count, language:data.language};
  }));
}
