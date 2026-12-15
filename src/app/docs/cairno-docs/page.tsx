import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileCode2,
  GitBranch,
  HelpCircle,
  Layers,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAIRNO_DOCS_MARKETPLACE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Cairno Docs Guide — Setup, Formats & Security | Cairno Labs",
  description:
    "Complete setup guide, Markdown, Mermaid, and OpenAPI usage, storage limits, and troubleshooting for Cairno Docs on Confluence Cloud.",
  alternates: {
    canonical: "/docs/cairno-docs/",
  },
};

const TOC_ITEMS = [
  { href: "#overview", label: "Overview" },
  { href: "#use-cases", label: "Use Cases" },
  { href: "#setup", label: "Installation & Setup" },
  { href: "#quick-start", label: "Quick Start" },
  { href: "#formats", label: "Supported Formats" },
  { href: "#exports-theme", label: "Exports, Dark Mode & Expand" },
  { href: "#storage-security", label: "Storage, Limits & Security" },
  { href: "#licensing", label: "Licensing & Grace Mode" },
  { href: "#troubleshooting", label: "Troubleshooting & Support" },
];

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <Box
      borderRadius="12px"
      border="1px solid"
      borderColor="var(--cairno-border)"
      bg="var(--cairno-bg-code)"
      overflow="hidden"
    >
      <Box
        px={4}
        py={2}
        borderBottom="1px solid"
        borderColor="var(--cairno-border)"
        bg="var(--cairno-bg-subtle)"
      >
        <Text
          className="cairno-mono"
          fontSize="11px"
          fontWeight="600"
          color="var(--cairno-fg-muted)"
          textTransform="uppercase"
          letterSpacing="0.06em"
        >
          {label}
        </Text>
      </Box>
      <Box as="pre" m={0} p={4} overflowX="auto" fontSize="xs" lineHeight="1.65" className="cairno-mono">
        <code>{code}</code>
      </Box>
    </Box>
  );
}

function SectionCard({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box
      as="section"
      id={id}
      p={{ base: 6, md: 8 }}
      borderRadius="16px"
      border="1px solid"
      borderColor="var(--cairno-border)"
      bg="var(--cairno-bg-surface)"
    >
      <VStack align="stretch" gap={4}>
        <Box>
          <Text
            className="cairno-mono"
            fontSize="11px"
            textTransform="uppercase"
            letterSpacing="0.1em"
            color="var(--cairno-ochre)"
            fontWeight="700"
            mb={1.5}
          >
            {eyebrow}
          </Text>
          <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="-0.025em">
            {title}
          </Heading>
        </Box>
        {children}
      </VStack>
    </Box>
  );
}

export default function CairnoDocsDocumentationPage() {
  return (
    <Flex
      direction="column"
      minH="100vh"
      bg="var(--cairno-bg-canvas)"
      color="var(--cairno-fg-primary)"
    >
      <Navbar />

      <Box as="main" flex="1">
        {/* HEADER */}
        <Box
          as="section"
          className="cairno-dot-grid"
          borderBottom="1px solid"
          borderColor="var(--cairno-border)"
          py={{ base: 12, md: 16 }}
        >
          <Container maxW="1120px" px={{ base: 4, md: 6 }}>
            <VStack align="flex-start" gap={4} maxW="820px">
              <HStack gap={2} fontSize="xs" color="var(--cairno-fg-muted)" wrap="wrap">
                <Link href="/" className="cairno-inline-link">
                  Cairno Labs
                </Link>
                <Text>/</Text>
                <Link href="/docs/" className="cairno-inline-link">
                  Docs
                </Link>
                <Text>/</Text>
                <Text className="cairno-mono" color="var(--cairno-fg-primary)">
                  Cairno Docs
                </Text>
              </HStack>

              <HStack gap={2} wrap="wrap">
                <Badge
                  className="cairno-mono"
                  px={3}
                  py={1}
                  borderRadius="full"
                  border="1px solid"
                  borderColor="var(--cairno-border-strong)"
                  bg="var(--cairno-bg-surface)"
                  color="var(--cairno-accent)"
                  fontSize="11px"
                  fontWeight="600"
                >
                  CONFLUENCE CLOUD · ATLASSIAN FORGE
                </Badge>
                <Badge
                  className="cairno-mono"
                  px={3}
                  py={1}
                  borderRadius="full"
                  bg="var(--cairno-accent-soft)"
                  color="var(--cairno-accent)"
                  fontSize="11px"
                  fontWeight="600"
                >
                  RUNS ON ATLASSIAN · ZERO-EGRESS
                </Badge>
              </HStack>

              <Heading
                as="h1"
                fontSize={{ base: "3xl", md: "44px" }}
                lineHeight="1.1"
                letterSpacing="-0.03em"
              >
                Cairno Docs Documentation
              </Heading>

              <Text fontSize={{ base: "md", md: "lg" }} lineHeight="1.65" color="var(--cairno-fg-secondary)">
                Complete setup, use cases, authoring workflows, storage architecture, and
                troubleshooting for{" "}
                <Box as="strong" color="var(--cairno-fg-primary)">
                  Cairno Docs: Markdown, Mermaid &amp; OpenAPI (Zero-Egress)
                </Box>{" "}
                on Confluence Cloud.
              </Text>

              <Text className="cairno-mono" fontSize="xs" color="var(--cairno-fg-muted)">
                Last updated: December 2026 · App Key: com.cairnolabs.confluence.cairno-docs
              </Text>

              <HStack gap={3} pt={2} wrap="wrap">
                <a
                  href={CAIRNO_DOCS_MARKETPLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    size="md"
                    borderRadius="10px"
                    bg="var(--cairno-accent)"
                    color="var(--cairno-accent-fg)"
                    fontWeight="600"
                    _hover={{ bg: "var(--cairno-accent-hover)" }}
                  >
                    <HStack gap={2}>
                      <Text>Install on Atlassian Marketplace</Text>
                      <ExternalLink size={15} />
                    </HStack>
                  </Button>
                </a>

                <Link href="/docs/connect-to-forge-migration/" style={{ textDecoration: "none" }}>
                  <Button
                    size="md"
                    variant="outline"
                    borderRadius="10px"
                    borderColor="var(--cairno-border-strong)"
                    bg="var(--cairno-bg-surface)"
                    color="var(--cairno-fg-primary)"
                    fontWeight="600"
                    _hover={{ bg: "var(--cairno-bg-subtle)" }}
                  >
                    <HStack gap={2}>
                      <Text>Connect → Forge Migration Guide</Text>
                      <ArrowRight size={15} />
                    </HStack>
                  </Button>
                </Link>
              </HStack>
            </VStack>
          </Container>
        </Box>

        {/* CONTENT + STICKY TOC */}
        <Container maxW="1120px" px={{ base: 4, md: 6 }} py={{ base: 10, md: 14 }}>
          <Grid templateColumns={{ base: "1fr", lg: "240px minmax(0, 1fr)" }} gap={8} alignItems="start">
            {/* Sidebar Navigation */}
            <Box
              as="nav"
              aria-label="Cairno Docs documentation sections"
              position={{ base: "static", lg: "sticky" }}
              top="88px"
              p={5}
              borderRadius="14px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <HStack gap={2} mb={3} color="var(--cairno-accent)">
                <BookOpen size={15} />
                <Text
                  className="cairno-mono"
                  fontSize="11px"
                  fontWeight="700"
                  textTransform="uppercase"
                  letterSpacing="0.08em"
                >
                  On This Page
                </Text>
              </HStack>
              <VStack align="stretch" gap={2}>
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="cairno-nav-link"
                    style={{ fontSize: "0.82rem", padding: "2px 0" }}
                  >
                    {item.label}
                  </a>
                ))}
              </VStack>
            </Box>

            {/* Main Documentation Body */}
            <VStack align="stretch" gap={6} fontSize="sm" lineHeight="1.75" color="var(--cairno-fg-secondary)">
              {/* 1. OVERVIEW */}
              <SectionCard id="overview" eyebrow="01 · Product Overview" title="What Is Cairno Docs?">
                <Text>
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    Cairno Docs
                  </Box>{" "}
                  is a single, native{" "}
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    Atlassian Forge
                  </Box>{" "}
                  macro for Confluence Cloud that renders{" "}
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    GitHub-Flavored Markdown (GFM)
                  </Box>
                  ,{" "}
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    Mermaid diagrams
                  </Box>
                  , and{" "}
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    read-only OpenAPI / Swagger 3.x specifications
                  </Box>{" "}
                  directly inside your Confluence pages.
                </Text>
                <Text>
                  Unlike legacy Connect add-ons that send page content to third-party vendor servers
                  for rendering, Cairno Docs bundles all parsing and rendering libraries inside the
                  Forge Custom UI package and executes{" "}
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    100% inside your browser and Atlassian Cloud
                  </Box>
                  — with zero external network egress.
                </Text>

                <Grid templateColumns={{ base: "1fr", sm: "repeat(3, 1fr)" }} gap={3} pt={1}>
                  {[
                    {
                      icon: Layers,
                      label: "3 Formats, 1 Macro",
                      desc: "Markdown, Mermaid & OpenAPI 3.x",
                    },
                    {
                      icon: ShieldCheck,
                      label: "Zero External Egress",
                      desc: "Runs on Atlassian · No vendor servers",
                    },
                    {
                      icon: Terminal,
                      label: "Zero-Config Setup",
                      desc: "Ready immediately after install",
                    },
                  ].map(({ icon: Icon, label, desc }) => (
                    <Box
                      key={label}
                      p={4}
                      borderRadius="12px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <HStack gap={2} color="var(--cairno-accent)" mb={1}>
                        <Icon size={15} />
                        <Text fontWeight="700" fontSize="xs" color="var(--cairno-fg-primary)">
                          {label}
                        </Text>
                      </HStack>
                      <Text fontSize="xs" color="var(--cairno-fg-muted)">
                        {desc}
                      </Text>
                    </Box>
                  ))}
                </Grid>
              </SectionCard>

              {/* 2. USE CASES */}
              <SectionCard
                id="use-cases"
                eyebrow="02 · Real-World Use Cases"
                title="How Engineering & Security Teams Use Cairno Docs"
              >
                <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}>
                  {[
                    {
                      icon: FileCode2,
                      title: "Engineering RFCs, ADRs & Runbooks",
                      body: "Paste or author GitHub-Flavored Markdown specs directly from Git repositories into Confluence—complete with comparison tables, task checklists, blockquotes, and syntax-highlighted code blocks with a 1-click Copy button.",
                    },
                    {
                      icon: GitBranch,
                      title: "Architecture & System Diagrams as Code",
                      body: "Maintain Flowcharts, Sequence diagrams, ERDs, Gantt timelines, C4 architecture diagrams, State machines, and Class diagrams in plain text Mermaid syntax. Review complex graphs interactively with Zoom, Pan, and Fullscreen—and export crisp SVG or 2x PNG images for slide decks and PDFs.",
                    },
                    {
                      icon: Code2,
                      title: "Internal API Documentation (OpenAPI 3.x)",
                      body: "Publish clean, read-only Swagger / OpenAPI 3.x (YAML or JSON) contracts for internal microservices showing HTTP methods, endpoint paths, parameters, request/response schemas, and example payloads—without exposing live HTTP execution or sending specs to external proxies.",
                    },
                    {
                      icon: Lock,
                      title: "Regulated & Security-Reviewed Environments",
                      body: "Designed for fintech, healthcare, defense, and enterprise IT teams whose procurement reviews block third-party egress. All rendering stays client-side and all storage remains within Atlassian Cloud (eligible for Runs on Atlassian and Atlassian Data Residency).",
                    },
                  ].map(({ icon: Icon, title, body }) => (
                    <Box
                      key={title}
                      p={5}
                      borderRadius="14px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <HStack gap={2.5} mb={2} color="var(--cairno-accent)">
                        <Icon size={17} />
                        <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)">
                          {title}
                        </Heading>
                      </HStack>
                      <Text fontSize="xs" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                        {body}
                      </Text>
                    </Box>
                  ))}
                </Grid>
              </SectionCard>

              {/* 3. INSTALLATION & SETUP */}
              <SectionCard
                id="setup"
                eyebrow="03 · Installation & Set-Up"
                title="Zero-Configuration Installation on Confluence Cloud"
              >
                <Text>
                  Cairno Docs requires{" "}
                  <Box as="strong" color="var(--cairno-fg-primary)">
                    no external account, no API keys, no webhooks, and no post-install server configuration
                  </Box>
                  . Once installed from the Atlassian Marketplace, the macro is immediately available
                  to all Confluence spaces on your site.
                </Text>

                <Box>
                  <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={2}>
                    Prerequisites
                  </Heading>
                  <VStack align="stretch" gap={1.5}>
                    {[
                      "An active Atlassian Confluence Cloud site.",
                      "Confluence Site Admin or Organization Admin permissions to install apps from Atlassian Marketplace.",
                      "No firewall allowlists or outbound network exceptions are needed (zero external egress).",
                    ].map((req) => (
                      <HStack key={req} gap={2.5} align="flex-start">
                        <Box color="var(--cairno-accent)" pt="4px">
                          <Check size={14} />
                        </Box>
                        <Text>{req}</Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>

                <Box>
                  <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={2}>
                    Step-by-Step Installation
                  </Heading>
                  <VStack align="stretch" gap={3}>
                    {[
                      {
                        step: "1",
                        title: "Open Atlassian Marketplace inside Confluence",
                        desc: "In your Confluence Cloud top navigation bar, select Apps → Find new apps, or open the Cairno Docs Marketplace listing directly via the link below.",
                      },
                      {
                        step: "2",
                        title: "Search for Cairno Docs",
                        desc: "Search for \"Cairno Docs\" and open the listing \"Cairno Docs: Markdown, Mermaid & OpenAPI (Zero-Egress)\" by Cairno Labs.",
                      },
                      {
                        step: "3",
                        title: "Install the App",
                        desc: "Click Get it now (free forever for up to 10 users) or Try it free (30-day evaluation for 11+ users) and confirm installation for your target Confluence Cloud site.",
                      },
                      {
                        step: "4",
                        title: "Verify Availability (No Additional Admin Setup Needed)",
                        desc: "Open any Confluence page in Edit mode and type /cairno. The Cairno Docs macro is ready to insert immediately—no global admin setup screen or external credentials required.",
                      },
                    ].map(({ step, title, desc }) => (
                      <HStack
                        key={step}
                        gap={3.5}
                        align="flex-start"
                        p={4}
                        borderRadius="12px"
                        border="1px solid"
                        borderColor="var(--cairno-border)"
                        bg="var(--cairno-bg-subtle)"
                      >
                        <Box
                          className="cairno-mono"
                          w={7}
                          h={7}
                          borderRadius="full"
                          bg="var(--cairno-accent)"
                          color="var(--cairno-accent-fg)"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          fontSize="xs"
                          fontWeight="700"
                          flexShrink={0}
                        >
                          {step}
                        </Box>
                        <Box>
                          <Text fontWeight="700" color="var(--cairno-fg-primary)" mb={0.5}>
                            {title}
                          </Text>
                          <Text fontSize="xs" lineHeight="1.65" color="var(--cairno-fg-secondary)">
                            {desc}
                          </Text>
                        </Box>
                      </HStack>
                    ))}
                  </VStack>
                  <Box pt={4}>
                    <a
                      href={CAIRNO_DOCS_MARKETPLACE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cairno-inline-link"
                      style={{ fontSize: "0.875rem", fontWeight: 600 }}
                    >
                      Open Cairno Docs on Atlassian Marketplace →
                    </a>
                  </Box>
                </Box>
              </SectionCard>

              {/* 4. QUICK START */}
              <SectionCard
                id="quick-start"
                eyebrow="04 · Quick Start Guide"
                title="Creating & Editing Technical Documentation in Confluence"
              >
                <VStack align="stretch" gap={3}>
                  <Box>
                    <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={1}>
                      1. Insert the Macro
                    </Heading>
                    <Text>
                      While editing a Confluence page, type{" "}
                      <code className="cairno-mono">/cairno</code> (or click the{" "}
                      <code className="cairno-mono">+</code> Insert menu → <em>View more</em>) and
                      select <Box as="strong" color="var(--cairno-fg-primary)">Cairno Docs</Box>.
                    </Text>
                  </Box>

                  <Box>
                    <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={1}>
                      2. Configure in the Macro Sidebar
                    </Heading>
                    <Text>
                      The native Confluence right-hand{" "}
                      <Box as="strong" color="var(--cairno-fg-primary)">Config Sidebar</Box> lets you:
                    </Text>
                    <VStack align="stretch" gap={1.5} mt={2}>
                      {[
                        "Select the document format: Markdown, Mermaid, or OpenAPI.",
                        "Add an optional document header title displayed above the rendered card.",
                        "Click Insert Example to load a ready-made starter template for the active format.",
                        "Monitor real-time UTF-8 byte size and automatic storage routing (Inline vs. Forge KVS).",
                      ].map((item) => (
                        <HStack key={item} gap={2.5} align="flex-start">
                          <Box color="var(--cairno-accent)" pt="4px">
                            <Check size={14} />
                          </Box>
                          <Text>{item}</Text>
                        </HStack>
                      ))}
                    </VStack>
                  </Box>

                  <Box>
                    <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={1}>
                      3. Edit with the Live Split-Pane Editor
                    </Heading>
                    <Text>
                      For longer RFCs, complex diagrams, or full OpenAPI specs, click{" "}
                      <Box as="strong" color="var(--cairno-fg-primary)">Open Full Editor</Box> in the
                      sidebar to launch the full-screen 50/50 split-pane modal:
                    </Text>
                    <VStack align="stretch" gap={1.5} mt={2}>
                      {[
                        "Left pane: Monospace source editor with Tab indentation (2 spaces), line counter, and UTF-8 size indicator.",
                        "Right pane: Instant live preview (200 ms debounce) with inline syntax diagnostics showing the exact line number when YAML, JSON, or Mermaid syntax has an error.",
                        "Click Apply Changes to return the updated document to the macro sidebar, then click Save and publish your Confluence page.",
                      ].map((item) => (
                        <HStack key={item} gap={2.5} align="flex-start">
                          <Box color="var(--cairno-accent)" pt="4px">
                            <Check size={14} />
                          </Box>
                          <Text>{item}</Text>
                        </HStack>
                      ))}
                    </VStack>
                  </Box>
                </VStack>
              </SectionCard>

              {/* 5. SUPPORTED FORMATS */}
              <SectionCard
                id="formats"
                eyebrow="05 · Supported Formats & Examples"
                title="Markdown, Mermaid & OpenAPI Examples"
              >
                <Box>
                  <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={2}>
                    GitHub-Flavored Markdown (GFM)
                  </Heading>
                  <Text mb={3}>
                    Supports headings, tables, task lists, blockquotes, links, inline code, and
                    fenced code blocks with syntax highlighting and a 1-click{" "}
                    <Box as="strong" color="var(--cairno-fg-primary)">Copy</Box> button. All HTML is
                    strictly sanitized via <code className="cairno-mono">rehype-sanitize</code>.
                  </Text>
                  <CodeBlock
                    label="Example · Markdown RFC"
                    code={`# RFC-042: Zero-Egress Docs Pipeline

| Component | Runtime | External Calls |
| :--- | :--- | :--- |
| Renderer | Browser (Custom UI) | 0 |
| Storage | Confluence + Forge KVS | 0 |

- [x] Sanitize Markdown via rehype-sanitize
- [x] Sync with Confluence Dark Mode`}
                  />
                </Box>

                <Box>
                  <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={2}>
                    Mermaid Diagrams
                  </Heading>
                  <Text mb={3}>
                    Supports Flowcharts, Sequence diagrams, ERDs, Gantt charts, State diagrams, Class
                    diagrams, and C4 architecture diagrams rendered locally under{" "}
                    <code className="cairno-mono">securityLevel: &apos;strict&apos;</code>.
                  </Text>
                  <CodeBlock
                    label="Example · Mermaid Flowchart"
                    code={`flowchart LR
  Author[Confluence Author] --> Macro[Cairno Docs Macro]
  Macro --> Render[Client-Side Browser Render]
  Macro --> Storage[(Atlassian Forge KVS)]`}
                  />
                </Box>

                <Box>
                  <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)" mb={2}>
                    OpenAPI / Swagger 3.x (YAML &amp; JSON)
                  </Heading>
                  <Text mb={3}>
                    Renders API metadata, server paths, endpoints grouped with HTTP method badges
                    (<code className="cairno-mono">GET</code>, <code className="cairno-mono">POST</code>,{" "}
                    <code className="cairno-mono">PUT</code>, <code className="cairno-mono">DELETE</code>),
                    parameters, request/response schemas (with cycle-safe{" "}
                    <code className="cairno-mono">$ref</code> resolution), and formatted JSON
                    examples. Intentionally read-only—no live &ldquo;Try it out&rdquo; outbound HTTP
                    requests.
                  </Text>
                  <CodeBlock
                    label="Example · OpenAPI 3.1 (YAML)"
                    code={`openapi: 3.1.0
info:
  title: Payments Service API
  version: 2.0.0
paths:
  /v2/invoices/{id}:
    get:
      summary: Retrieve an invoice by ID
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: Invoice returned successfully`}
                  />
                </Box>
              </SectionCard>

              {/* 6. EXPORTS, DARK MODE & EXPAND */}
              <SectionCard
                id="exports-theme"
                eyebrow="06 · Workspace Experience"
                title="Diagram Exports, Dark Mode Sync & Expand Macros"
              >
                <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4}>
                  <Box
                    p={5}
                    borderRadius="14px"
                    border="1px solid"
                    borderColor="var(--cairno-border)"
                    bg="var(--cairno-bg-subtle)"
                  >
                    <HStack gap={2} color="var(--cairno-accent)" mb={2}>
                      <Download size={16} />
                      <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)">
                        Interactive Mermaid Viewport &amp; Exports
                      </Heading>
                    </HStack>
                    <Text fontSize="xs" lineHeight="1.7">
                      Published Mermaid diagrams include a built-in toolbar for{" "}
                      <strong>Zoom In / Zoom Out / Reset</strong>, click-and-drag{" "}
                      <strong>Pan</strong>, <strong>Fullscreen</strong> inspection, and 1-click{" "}
                      <strong>Export SVG</strong> or <strong>Export PNG (2× retina)</strong>—generated
                      100% in your browser.
                    </Text>
                  </Box>

                  <Box
                    p={5}
                    borderRadius="14px"
                    border="1px solid"
                    borderColor="var(--cairno-border)"
                    bg="var(--cairno-bg-subtle)"
                  >
                    <HStack gap={2} color="var(--cairno-accent)" mb={2}>
                      <Moon size={16} />
                      <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)">
                        Native Dark Mode &amp; Expand-Macro Safe
                      </Heading>
                    </HStack>
                    <Text fontSize="xs" lineHeight="1.7">
                      Cairno Docs automatically inherits Confluence&apos;s{" "}
                      <strong>Light and Dark themes</strong> via the Forge Theme API. Built-in{" "}
                      <code className="cairno-mono">ResizeObserver</code> and{" "}
                      <code className="cairno-mono">IntersectionObserver</code> hooks ensure diagrams
                      placed inside Confluence <strong>Expand</strong> macros re-render cleanly at
                      full width when expanded.
                    </Text>
                  </Box>
                </Grid>
              </SectionCard>

              {/* 7. STORAGE, LIMITS & SECURITY */}
              <SectionCard
                id="storage-security"
                eyebrow="07 · Architecture, Storage & Security"
                title="Hybrid Atlassian Storage, Size Limits & Zero-Egress Security"
              >
                <Box>
                  <HStack gap={2} color="var(--cairno-accent)" mb={2}>
                    <Database size={16} />
                    <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)">
                      Automatic Hybrid Storage (100% Inside Atlassian Cloud)
                    </Heading>
                  </HStack>
                  <VStack align="stretch" gap={2}>
                    <Box
                      p={4}
                      borderRadius="12px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <Text fontWeight="700" color="var(--cairno-fg-primary)">
                        Inline Mode (≤ 8 KB UTF-8)
                      </Text>
                      <Text fontSize="xs" color="var(--cairno-fg-secondary)">
                        Small and medium documents are saved directly inside native Confluence macro
                        configuration parameters, traveling seamlessly with Confluence page history.
                      </Text>
                    </Box>
                    <Box
                      p={4}
                      borderRadius="12px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <Text fontWeight="700" color="var(--cairno-fg-primary)">
                        Forge Hosted Storage Mode (&gt; 8 KB up to 200 KB UTF-8)
                      </Text>
                      <Text fontSize="xs" color="var(--cairno-fg-secondary)">
                        Larger RFCs and OpenAPI specifications automatically spill over to
                        Atlassian-hosted Forge Key-Value Store (
                        <code className="cairno-mono">storage:app</code>), keeping all data inside
                        your Atlassian Cloud tenant and inheriting Atlassian Data Residency. If a
                        document shrinks back to ≤ 8 KB, Cairno Docs automatically cleans up the old
                        KVS key.
                      </Text>
                    </Box>
                  </VStack>
                </Box>

                <Box>
                  <HStack gap={2} color="var(--cairno-accent)" mb={2}>
                    <ShieldCheck size={16} />
                    <Heading as="h3" fontSize="md" color="var(--cairno-fg-primary)">
                      Security &amp; Compliance Summary
                    </Heading>
                  </HStack>
                  <VStack align="stretch" gap={1.5}>
                    {[
                      "Zero permissions.external entries in manifest.yml (no outbound fetch, scripts, or images).",
                      "Minimal Forge scope: storage:app only.",
                      "Zero third-party cookies, analytics beacons, or external telemetry.",
                      "Strict XSS protection: rehype-sanitize for Markdown, securityLevel: 'strict' + defensive SVG sanitization for Mermaid, and prototype-pollution guards in YAML parsing.",
                    ].map((point) => (
                      <HStack key={point} gap={2.5} align="flex-start">
                        <Box color="var(--cairno-accent)" pt="4px">
                          <Check size={14} />
                        </Box>
                        <Text>{point}</Text>
                      </HStack>
                    ))}
                  </VStack>
                  <HStack gap={4} wrap="wrap" pt={3} fontSize="xs">
                    <Link href="/security/" className="cairno-inline-link">
                      Security Architecture →
                    </Link>
                    <Link href="/privacy/" className="cairno-inline-link">
                      Privacy Policy →
                    </Link>
                    <Link href="/dpa/" className="cairno-inline-link">
                      Data Processing Addendum →
                    </Link>
                    <Link href="/terms/" className="cairno-inline-link">
                      Terms of Service →
                    </Link>
                  </HStack>
                </Box>
              </SectionCard>

              {/* 8. LICENSING & GRACE MODE */}
              <SectionCard
                id="licensing"
                eyebrow="08 · Billing & Licensing"
                title="Marketplace Licensing & Read-Only Grace Mode"
              >
                <VStack align="stretch" gap={2}>
                  <Text>
                    Cairno Docs is billed natively through{" "}
                    <Box as="strong" color="var(--cairno-fg-primary)">Atlassian Marketplace</Box>:
                  </Text>
                  <VStack align="stretch" gap={1.5}>
                    {[
                      "Up to 10 users: Free forever with the full feature set.",
                      "11+ users: Includes a 30-day free trial, then $0.55 / user / month (11–100 users) with progressive Marketplace volume tiers above 100 users.",
                      "Read-Only Grace Mode: If a trial or subscription expires, Cairno Docs never locks out your knowledge. All previously saved Markdown, Mermaid diagrams, and OpenAPI specs remain visible in read-only mode while editing is paused until a Confluence Admin renews the license.",
                    ].map((item) => (
                      <HStack key={item} gap={2.5} align="flex-start">
                        <Box color="var(--cairno-accent)" pt="4px">
                          <Check size={14} />
                        </Box>
                        <Text>{item}</Text>
                      </HStack>
                    ))}
                  </VStack>
                </VStack>
              </SectionCard>

              {/* 9. TROUBLESHOOTING & SUPPORT */}
              <SectionCard
                id="troubleshooting"
                eyebrow="09 · Troubleshooting & Support"
                title="Common Questions & Direct Engineering Support"
              >
                <VStack align="stretch" gap={3}>
                  {[
                    {
                      q: "My Mermaid diagram or OpenAPI YAML shows a syntax error banner.",
                      a: "Open the Split-Pane Editor to inspect the inline error banner, which highlights the exact line number where parsing failed. Check indentation in YAML specs or unclosed quotes/brackets in Mermaid diagrams.",
                    },
                    {
                      q: "I reached the 200 KB document size limit.",
                      a: "Each Cairno Docs macro supports up to 200 KB of UTF-8 source text. For very large monolithic OpenAPI specifications, split endpoints by domain or service across separate macros or Confluence child pages.",
                    },
                    {
                      q: "Editing is disabled and a license banner appears.",
                      a: "Your site is in Read-Only Grace Mode because the Atlassian Marketplace trial or subscription has expired. Existing content remains readable; ask a Confluence Site Admin to renew the license under Apps → Manage apps.",
                    },
                    {
                      q: "How do I uninstall Cairno Docs?",
                      a: "A Confluence Site Admin can uninstall the app at any time from Confluence → Apps → Manage apps → Cairno Docs → Uninstall. No external vendor cleanup is required because no data is stored outside Atlassian Cloud.",
                    },
                  ].map(({ q, a }) => (
                    <Box
                      key={q}
                      p={4}
                      borderRadius="12px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <HStack gap={2} mb={1} color="var(--cairno-fg-primary)">
                        <HelpCircle size={15} color="var(--cairno-accent)" />
                        <Text fontWeight="700">{q}</Text>
                      </HStack>
                      <Text fontSize="xs" lineHeight="1.65" color="var(--cairno-fg-secondary)">
                        {a}
                      </Text>
                    </Box>
                  ))}
                </VStack>

                <Flex
                  direction={{ base: "column", sm: "row" }}
                  justify="space-between"
                  align={{ base: "flex-start", sm: "center" }}
                  gap={4}
                  p={5}
                  mt={2}
                  borderRadius="14px"
                  border="1px solid"
                  borderColor="var(--cairno-border-strong)"
                  bg="var(--cairno-bg-subtle)"
                >
                  <Box>
                    <HStack gap={2} color="var(--cairno-accent)" mb={1}>
                      <Wrench size={15} />
                      <Text className="cairno-mono" fontSize="xs" fontWeight="700" textTransform="uppercase">
                        Direct Asynchronous Support
                      </Text>
                    </HStack>
                    <Text fontSize="xs" color="var(--cairno-fg-secondary)">
                      Questions, bug reports, or enterprise security questionnaires? Email our
                      engineering team directly (&lt;24h response on business days). See our{" "}
                      <Link href="/sla/" className="cairno-inline-link">
                        Support SLA
                      </Link>
                      .
                    </Text>
                  </Box>
                  <a href="mailto:support@cairnolabs.com" style={{ textDecoration: "none", flexShrink: 0 }}>
                    <Button
                      size="sm"
                      borderRadius="10px"
                      px={4}
                      bg="var(--cairno-accent)"
                      color="var(--cairno-accent-fg)"
                      _hover={{ bg: "var(--cairno-accent-hover)" }}
                    >
                      <HStack gap={2}>
                        <Mail size={14} />
                        <Text>support@cairnolabs.com</Text>
                      </HStack>
                    </Button>
                  </a>
                </Flex>
              </SectionCard>
            </VStack>
          </Grid>
        </Container>
      </Box>

      <Footer />
    </Flex>
  );
}
