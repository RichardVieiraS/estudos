import fs from "fs";
import path from "path";
import Post from "@/components/Post";

export default function Home() {
  const filePath = path.join(process.cwd(), "/src/app/elasticity/elasticity.md");
  console.log(filePath)
  const content = fs.readFileSync(filePath, "utf-8");

  return (
    <main style={{ padding: 40 }}>
      <Post content={content} />
    </main>
  );
}
