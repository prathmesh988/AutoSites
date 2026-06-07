import { NextResponse } from "next/server";

// Fallback templates if GitHub API rate limits us or fails
const FALLBACK_TEMPLATES = [
  {
    id: "template-Furniture",
    name: "Furniture Showcase",
    repoName: "template-Furniture",
    imageUrl: "https://raw.githubusercontent.com/mahimaChabra/template-Furniture/main/image.webp",
    description: "Premium, state-of-the-art furniture catalog and shop design. Features elegant spacing, rich image galleries, and premium typography.",
    repoUrl: "https://github.com/mahimaChabra/template-Furniture"
  },
  {
    id: "template-WeightLoss",
    name: "WeightLoss Program",
    repoName: "template-WeightLoss",
    imageUrl: "https://raw.githubusercontent.com/mahimaChabra/template-WeightLoss/main/image.webp",
    description: "Modern health, coaching, and fitness landing page. Designed with dark-mode aesthetic options, clean statistics cards, and clear calls to action.",
    repoUrl: "https://github.com/mahimaChabra/template-WeightLoss"
  }
];

// In-memory cache to prevent hitting rate limits repeatedly
let cache: { data: any[]; timestamp: number } | null = null;
const CACHE_DURATION = 1000 * 60 * 10; // 10 minutes cache

export async function GET() {
  const now = Date.now();
  if (cache && now - cache.timestamp < CACHE_DURATION) {
    return NextResponse.json(cache.data);
  }

  try {
    const reposResponse = await fetch("https://api.github.com/users/mahimaChabra/repos?per_page=100", {
      headers: {
        "User-Agent": "next-app-template-fetcher"
      },
      next: { revalidate: 600 } // ISR for 10 mins
    });

    if (!reposResponse.ok) {
      throw new Error(`GitHub API returned status: ${reposResponse.status}`);
    }

    const repos = await reposResponse.json();

    if (!Array.isArray(repos)) {
      throw new Error("Invalid response format from GitHub API");
    }

    // Filter repos containing "template"
    const templateRepos = repos.filter((repo: any) => 
      repo.name.toLowerCase().includes("template")
    );

    const validTemplates: any[] = [];

    // Verify presence of image.webp for each template repository
    await Promise.all(
      templateRepos.map(async (repo: any) => {
        const imageUrl = `https://raw.githubusercontent.com/mahimaChabra/${repo.name}/${repo.default_branch || "main"}/image.webp`;
        try {
          const imgCheck = await fetch(imageUrl, { 
            method: "HEAD",
            headers: {
              "User-Agent": "next-app-template-fetcher"
            }
          });
          if (imgCheck.ok) {
            // Format name nicely: e.g., "template-Furniture" -> "Furniture"
            let formattedName = repo.name.replace(/^template-/, "");
            // Capitalize and insert spaces before capitals if needed
            formattedName = formattedName
              .replace(/[-_]/g, " ")
              .replace(/\b\w/g, (char: string) => char.toUpperCase());

            validTemplates.push({
              id: repo.name,
              name: formattedName,
              repoName: repo.name,
              imageUrl,
              description: repo.description || `High-quality web design template transformed from the ${formattedName} repository.`,
              repoUrl: repo.html_url
            });
          }
        } catch (err) {
          // Ignore failed checks, they won't be added to validTemplates
        }
      })
    );

    // If no templates found (or rate-limited/failed checks), use fallback
    const finalTemplates = validTemplates.length > 0 ? validTemplates : FALLBACK_TEMPLATES;

    // Cache the result
    cache = {
      data: finalTemplates,
      timestamp: now
    };

    return NextResponse.json(finalTemplates);
  } catch (error: any) {
    console.error("Error fetching templates from GitHub:", error.message);
    // Graceful fallback
    return NextResponse.json(FALLBACK_TEMPLATES);
  }
}
