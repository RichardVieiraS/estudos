import fs from "fs";
import path from "path";
import Post from "@/components/Post";
import styles from './page.module.css'

export default function Matrizes() {
  const filePath = path.join(process.cwd(), "/src/app/matrizes/matrizes.md");
  console.log(filePath)
  const content = fs.readFileSync(filePath, "utf-8");

  return (
    <main style={{ padding: 40 }} className={styles.markdown}>
      <Post content={content} />
    </main>
  );
}
