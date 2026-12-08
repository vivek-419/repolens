import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Code,
  Database,
  FileCode,
  GitBranch,
  Lock,
  MagnifyingGlass,
  ShieldCheck,
  TerminalWindow,
} from "@phosphor-icons/react/dist/ssr";

import { LandingNav } from "@/components/landing/landing-nav";
import { BrandMark } from "@/components/layout/app-shell";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { TaglineReveal } from "@/components/motion/tagline-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { getGithubLoginUrl } from "@/lib/api";
import { cn } from "@/lib/utils";

const benefits = [
  {
    title: "Private repositories included",
    description:
      "Authenticate through GitHub OAuth with repo scope. Access tokens are encrypted with AES before touching PostgreSQL.",
    icon: Lock,
  },
  {
    title: "Retrieval over full repositories",
    description:
      "Code is filtered, split into 800 character chunks, and embedded into pgvector so answers stay fast on large codebases.",
    icon: Database,
  },
  {
    title: "Clickable file citations",
    description:
      "Every assistant response links directly to the retrieved source files in GitHub rather than guessing paths from memory.",
    icon: FileCode,
  },
  {
    title: "Streamed token responses",
    description:
      "Answers arrive over Server Sent Events as they are generated, with saved chat sessions organized per repository.",
    icon: TerminalWindow,
  },
];

const steps = [
  {
    number: "01",
    title: "Connect your GitHub account",
    description:
      "Sign in once with GitHub OAuth. RepoLens syncs your public and private repositories without cloning anything to your laptop.",
  },
  {
    number: "02",
    title: "Index a repository into pgvector",
    description:
      "Background workers skip build artifacts and lockfiles, split source files into clean chunks, and store their vector embeddings.",
  },
  {
    number: "03",
    title: "Ask questions with grounded context",
    description:
      "Each question fetches the top eight matching code chunks and streams a concise technical answer with source links.",
  },
];

const faqs = [
  {
    question: "Why use RepoLens instead of pasting a GitHub link into a chatbot?",
    answer:
      "Public chatbots cannot read private repositories and only skim a handful of public pages. RepoLens indexes your actual repository files into pgvector and retrieves the exact relevant chunks for every question.",
  },
  {
    question: "How are my GitHub access tokens stored?",
    answer:
      "GitHub OAuth tokens are encrypted using Spring Security TextEncryptor before being persisted in PostgreSQL, and are decrypted only in memory when syncing or indexing repositories.",
  },
  {
    question: "Which files are skipped during repository indexing?",
    answer:
      "RepoLens automatically excludes dependency folders, build outputs, lockfiles, hidden files, and files above 100 KB so your vector index stays focused on real source code.",
  },
  {
    question: "Can I index private organization repositories?",
    answer:
      "Yes. Because authentication requests the repo scope, any repository your GitHub user can read is available in your dashboard.",
  },
  {
    question: "How does RepoLens prevent hallucinated file paths?",
    answer:
      "The prompt instructs the model to answer strictly from retrieved chunks, and citation chips are built directly from the vector store document metadata.",
  },
  {
    question: "Where is my chat history saved?",
    answer:
      "Every repository keeps its own list of chat sessions and messages inside PostgreSQL, so you can return to earlier architecture discussions at any time.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:bg-background focus:px-3 focus:py-2 button-sm"
      >
        Skip to content
      </a>

      <LandingNav />

      <main id="main-content" className="mx-auto w-full max-w-7xl px-4 md:px-6">
        {/* 1. HERO */}
        <section className="flex flex-col items-center pt-12 pb-8 text-center md:pt-16 md:pb-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0D9488]/25 bg-card px-3 py-1 caption-4 text-muted-foreground dark:border-[#2DD4BF]/25">
            <GitBranch className="size-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
            <span>Public and private GitHub repositories</span>
          </div>

          <h1 className="hero-heading-gradient heading-3 sm:heading-2 lg:heading-1 max-w-[680px]">
            Ask your codebase.
            <br />
            Get cited answers.
          </h1>

          <p className="body-3 mt-6 max-w-[680px] text-muted-foreground">
            Connect GitHub, index any repository into PostgreSQL and pgvector,
            and stream grounded answers that link directly to your source files.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={getGithubLoginUrl()}
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex items-center gap-2 px-4 py-2 button-md transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              )}
            >
              Connect GitHub repository
              <ArrowRight className="size-4" />
            </a>
            <p className="caption-5 text-muted-foreground">
              Free to run locally · Encrypted OAuth tokens · Instant workspace setup
            </p>
          </div>

          {/* Product Preview Visual */}
          <ScrollReveal className="mt-12 w-full">
            <div className="rounded-2xl border bg-card p-4 text-left">
              <div className="flex items-center justify-between gap-4 pb-4">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                  <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                  <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                  <span className="ml-2 font-mono caption-4 text-muted-foreground">
                    acme/payments service · 142 chunks ready
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0D9488]/25 bg-[#0D9488]/10 px-2 py-0.5 caption-4 text-[#0D9488] dark:border-[#2DD4BF]/25 dark:bg-[#2DD4BF]/10 dark:text-[#2DD4BF]">
                  <CheckCircle className="size-3.5" weight="fill" />
                  Indexed
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-[260px_1fr]">
                <div className="hidden rounded-lg border bg-muted/40 p-3 md:flex md:flex-col md:gap-2">
                  <p className="caption-3 text-muted-foreground">Sessions</p>
                  <div className="rounded-sm bg-accent px-2.5 py-2 caption-4 text-foreground">
                    Webhook signature check
                  </div>
                  <div className="rounded-sm px-2.5 py-2 caption-4 text-muted-foreground">
                    Database retry logic
                  </div>
                  <div className="rounded-sm px-2.5 py-2 caption-4 text-muted-foreground">
                    OAuth token encryption
                  </div>
                </div>

                <div className="space-y-4 rounded-lg border bg-background p-4">
                  <div className="ml-auto w-fit max-w-md rounded-lg bg-primary px-3 py-2 body-6 text-primary-foreground">
                    Where are incoming webhook signatures verified?
                  </div>

                  <div className="space-y-3 rounded-lg border bg-card p-4">
                    <p className="body-6 text-foreground">
                      Incoming requests are verified in{" "}
                      <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono caption-4">
                        WebhookVerifier.java
                      </code>{" "}
                      using HMAC SHA256 against the raw payload bytes before
                      dispatching events to the queue.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border bg-muted/60 px-2.5 py-1 font-mono caption-4 text-foreground">
                        <Code className="size-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                        src/security/WebhookVerifier.java
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border bg-muted/60 px-2.5 py-1 font-mono caption-4 text-foreground">
                        <Code className="size-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                        src/api/WebhookController.java
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 2. PROBLEM TO SOLUTION */}
        <section className="py-10 md:py-12">
          <ScrollReveal>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border bg-card p-6">
                <p className="caption-3 text-muted-foreground">The friction</p>
                <h2 className="title-1 mt-2">
                  Searching unfamiliar code takes hours of grepping
                </h2>
                <p className="body-6 mt-3 text-muted-foreground">
                  Pasting snippets into a generic chat window loses context,
                  misses private repositories, and forces you to verify every
                  guessed file name by hand.
                </p>
              </div>

              <div className="rounded-2xl border bg-card p-6">
                <p className="caption-3 text-[#0D9488] dark:text-[#2DD4BF]">
                  The solution
                </p>
                <h2 className="title-1 mt-2">
                  Semantic retrieval grounded in your exact repository
                </h2>
                <p className="body-6 mt-3 text-muted-foreground">
                  RepoLens indexes source files once, fetches the eight most
                  relevant code chunks per question, and streams answers with
                  direct GitHub file citations.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. BENEFITS */}
        <section id="benefits" className="py-10 md:py-12">
          <ScrollReveal>
            <div className="max-w-[680px]">
              <p className="caption-3 text-[#0D9488] dark:text-[#2DD4BF]">
                Capabilities
              </p>
              <h2 className="heading-4 mt-2">
                Built for real engineering repositories
              </h2>
              <p className="body-3 mt-3 text-muted-foreground">
                Every piece of the pipeline is designed for private access,
                accurate context retrieval, and verifiable answers.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {benefits.map((item, idx) => (
              <ScrollReveal key={item.title} delayMs={idx * 60}>
                <article className="flex h-full flex-col rounded-2xl border bg-card p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/40">
                  <div className="flex size-10 items-center justify-center rounded-lg border bg-background">
                    <item.icon className="size-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                  </div>
                  <h3 className="title-2 mt-4">{item.title}</h3>
                  <p className="body-6 mt-2 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 4. MANDATORY TAGLINE REVEAL */}
        <section className="py-12 md:py-16">
          <TaglineReveal
            lines={[
              "Stop digging through folders",
              "to understand how a service works.",
              "Ask your repository directly.",
            ]}
          />
        </section>

        {/* 5. HOW IT WORKS */}
        <section id="how-it-works" className="py-10 md:py-12">
          <ScrollReveal>
            <div className="max-w-[680px]">
              <p className="caption-3 text-[#0D9488] dark:text-[#2DD4BF]">
                Workflow
              </p>
              <h2 className="heading-4 mt-2">
                From GitHub login to cited answers in three steps
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step, idx) => (
              <ScrollReveal key={step.number} delayMs={idx * 80}>
                <div className="flex h-full flex-col rounded-2xl border bg-card p-6">
                  <span className="font-mono caption-3 text-[#0D9488] dark:text-[#2DD4BF]">
                    {step.number}
                  </span>
                  <h3 className="title-2 mt-3">{step.title}</h3>
                  <p className="body-6 mt-2 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 6. PROOF / ARCHITECTURE */}
        <section className="py-10 md:py-12">
          <ScrollReveal>
            <div className="rounded-2xl border bg-card p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-foreground">
                    <ShieldCheck className="size-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                    <span className="title-3">AES encrypted tokens</span>
                  </div>
                  <p className="body-6 mt-2 text-muted-foreground">
                    GitHub credentials never sit in plain text inside your
                    database.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-foreground">
                    <MagnifyingGlass className="size-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                    <span className="title-3">Top 8 chunk retrieval</span>
                  </div>
                  <p className="body-6 mt-2 text-muted-foreground">
                    Cosine similarity search via pgvector keeps prompts focused
                    and fast.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Database className="size-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                    <span className="title-3">PostgreSQL persistence</span>
                  </div>
                  <p className="body-6 mt-2 text-muted-foreground">
                    All repositories, vectors, and chat sessions stay under your
                    control.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="py-10 md:py-12">
          <ScrollReveal>
            <div className="max-w-[680px]">
              <p className="caption-3 text-[#0D9488] dark:text-[#2DD4BF]">
                Questions
              </p>
              <h2 className="heading-4 mt-2">Frequently asked questions</h2>
            </div>

            <div className="mt-8 rounded-2xl border bg-card px-6 py-2">
              <Accordion className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`}>
                    <AccordionTrigger className="title-3 py-4 text-left hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="body-6 pb-4 text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </section>

        {/* 8. FINAL CTA */}
        <section className="py-10 md:py-16">
          <ScrollReveal>
            <div className="flex flex-col items-center rounded-2xl border bg-card px-6 py-12 text-center md:py-16">
              <h2 className="heading-4 max-w-[680px]">
                Ready to query your repositories?
              </h2>
              <p className="body-3 mt-3 max-w-[540px] text-muted-foreground">
                Sign in with GitHub, select a repository, and start chatting in
                under a minute.
              </p>
              <div className="mt-8">
                <a
                  href={getGithubLoginUrl()}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "inline-flex items-center gap-2 px-4 py-2 button-md transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
                  )}
                >
                  Connect GitHub repository
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t px-4 py-8 md:px-6 sm:flex-row">
        <BrandMark />
        <div className="flex flex-wrap items-center gap-6 caption-4 text-muted-foreground">
          <Link href="/login" className="hover:text-foreground transition-colors duration-300">
            Sign in
          </Link>
          <a href="#faq" className="hover:text-foreground transition-colors duration-300">
            Privacy policy
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors duration-300">
            Terms of service
          </a>
        </div>
      </footer>
    </div>
  );
}
