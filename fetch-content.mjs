import fs from "node:fs";
import path from "node:path";

const STRAPI_URL = "http://localhost:1337";
const OUTPUT_DIR = "./src/content/docs/articles";

async function main() {
  const res = await fetch(`${STRAPI_URL}/api/articles?populate=*`);

  if (!res.ok) {
    throw new Error(`Strapi request failed: ${res.status} ${res.statusText}`);
  }

  const { data: articles } = await res.json();

  if (!articles || articles.length === 0) {
    console.log("No published articles found in Strapi. Nothing to write.");
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  for (const article of articles) {
    const { Title, Description, slug, blocks } = article;

    if (!slug) {
      console.warn(`Skipping article "${Title}" — missing slug.`);
      continue;
    }

    const body = (blocks || [])
      .map((block) => block.body || "")
      .filter(Boolean)
      .join("\n\n");

    const safeTitle = (Title || "").replace(/"/g, '\\"');
    const safeDescription = (Description || "").replace(/"/g, '\\"');

    const frontmatter = [
      "---",
      `title: "${safeTitle}"`,
      `description: "${safeDescription}"`,
      "---",
      "",
    ].join("\n");

    const fileContent = frontmatter + body + "\n";
    const filePath = path.join(OUTPUT_DIR, `${slug}.md`);

    fs.writeFileSync(filePath, fileContent, "utf8");
    console.log(`Wrote ${filePath}`);
  }

  console.log(`\nDone. Generated ${articles.length} page(s).`);
}

main().catch((err) => {
  console.error("Failed to fetch content from Strapi:", err.message);
  process.exit(1);
});
