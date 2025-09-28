export async function fetchGithubRepos(username: string) {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos`);
    if (!res.ok) throw new Error("Failed to fetch repos");
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
