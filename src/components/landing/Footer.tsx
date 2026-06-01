import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-alt py-12">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Image src="/wordmark.svg" alt="Myara" width={96} height={22} />
            <p className="mt-3 max-w-xs text-sm text-text-muted">
              Personal finance, calmly. Built with love.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterColumn title="Legal">
              <FooterLink href="/privacy">Privacy</FooterLink>
              <FooterLink href="/terms">Terms</FooterLink>
            </FooterColumn>

            <FooterColumn title="Support">
              <FooterLink href="mailto:info@myara.com">info@myara.com</FooterLink>
            </FooterColumn>

            <FooterColumn title="Social">
              {/* TODO: replace with real handles when available */}
              <FooterLink href="https://x.com/myara_app" external>
                X / Twitter
              </FooterLink>
              <FooterLink href="https://instagram.com/myara.app" external>
                Instagram
              </FooterLink>
            </FooterColumn>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-text-subtle sm:flex-row sm:items-center">
          <p>© {year} Red Berry Digital. All rights reserved.</p>
          {/* TODO: wire a real language switcher once /de, /es, /fr, /bg routes exist */}
          <select
            aria-label="Language"
            defaultValue="en"
            className="rounded-md border border-border bg-bg-card/60 px-2 py-1 text-text-muted"
            disabled
          >
            <option value="en">English</option>
          </select>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <li>
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener" : undefined}
          className="text-text-muted transition-colors hover:text-text-primary"
        >
          {children}
        </a>
      </li>
    );
  }
  return (
    <li>
      <Link href={href} className="text-text-muted transition-colors hover:text-text-primary">
        {children}
      </Link>
    </li>
  );
}
