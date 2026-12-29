import { cacheLife } from "next/cache";
import { headers } from "next/headers";

type GitHubRepository = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  topics: string[];
};

async function getPublicRepositories() {
  "use cache";
  cacheLife({ revalidate: 3600 });

  const response = await fetch(
    "https://api.github.com/users/manish746320/repos?sort=updated&per_page=100",
    {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub repository request failed (${response.status}).`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error("GitHub returned an unexpected repository response.");
  }

  return (payload as GitHubRepository[])
    .filter(
      (repo) =>
        repo &&
        typeof repo.id === "number" &&
        !repo.fork &&
        !repo.archived &&
        typeof repo.html_url === "string",
    )
    .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))
    .slice(0, 6)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      url: repo.html_url,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
      topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
    }));
}

export async function GET() {
  // Keep the route request-time; the upstream repository response is cached separately.
  await headers();

  try {
    const repositories = await getPublicRepositories();

    return Response.json(
      {
        repositories,
        source: "github-public-api",
        fetchedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return Response.json(
      {
        repositories: [],
        source: "unavailable",
        message: "GitHub repository data is temporarily unavailable. Use the profile link to browse repositories.",
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
