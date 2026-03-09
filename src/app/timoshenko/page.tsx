import fs from "fs";
import path from "path";
import Post from "@/components/Post";
import styles from './page.module.css'

export default function Timoshenko() {
  const filePath = path.join(process.cwd(), "/src/app/timoshenko/timoshenko.md");
  const filePathNotation = path.join(process.cwd(), "/src/app/timoshenko/timoshenko_notation.md");
  console.log(filePath)
  const content = fs.readFileSync(filePath, "utf-8");
  const contentNotation = fs.readFileSync(filePathNotation, "utf-8");

  return (
    <main className={styles.markdown}>
      <div className={styles.principal}>
        <Post content={content} />
      </div>
      <div className={styles.notation}>
        <Post content={contentNotation} />
      </div>
    </main>
  );
}
