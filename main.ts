import { readFileSync } from "node:fs";

const posts: string[] = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf-8"));

for (const post of posts) {
  console.log(post);
}



