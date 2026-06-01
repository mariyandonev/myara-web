import fs from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

type Props = { slug: "privacy" | "terms" };

export async function LegalPage({ slug }: Props) {
  const file = path.join(process.cwd(), "src", "content", `${slug}.md`);
  const md = await fs.readFile(file, "utf8");

  return (
    <>
      <header className="border-b border-border bg-bg-alt/40">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Myara home">
            <Image src="/wordmark.svg" alt="Myara" width={96} height={22} />
          </Link>
          <Link
            href="/"
            className="text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            ← Back to home
          </Link>
        </Container>
      </header>
      <main className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <article className="markdown">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{md}</ReactMarkdown>
          </article>
        </Container>
      </main>
    </>
  );
}
