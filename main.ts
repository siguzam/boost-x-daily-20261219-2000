import postsFile from "./POSTS.json";

const EXPECTED_HANDLE = "S1guzam";
const EXPECTED_POSTS = 4;

function fail(message: string): never {
  throw new Error(message);
}

const { xHandle, posts } = postsFile as { xHandle?: unknown; posts?: unknown };
if (xHandle !== EXPECTED_HANDLE) fail(`xHandle must be ${EXPECTED_HANDLE}`);
if (!Array.isArray(posts)) fail("posts must be an array");
if (posts.length !== EXPECTED_POSTS) fail(`expected ${EXPECTED_POSTS} posts, got ${posts.length}`);
const pattern = new RegExp(`^https://x\\.com/${EXPECTED_HANDLE}/status/[0-9]+$`);
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) fail(`invalid post URL: ${String(post)}`);
}
if (new Set(posts).size !== posts.length) fail("posts must be unique");
console.log(`${xHandle}: ${posts.length} quote posts`);
for (const post of posts) console.log(`- ${post}`);
