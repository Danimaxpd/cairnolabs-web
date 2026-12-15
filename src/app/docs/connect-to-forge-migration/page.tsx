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
  Check,
  ExternalLink,
  GitBranch,
  Lock,
  ServerOff,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAIRNO_DOCS_MARKETPLACE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title:
    "Migrating Confluence Markdown, Mermaid & OpenAPI Macros from Connect to Forge (Runs on Atlassian) | Cairno Labs",
  description:
    "Step-by-step, zero-downtime migration guide for Confluence Cloud admins moving away from legacy Connect Markdown, Mermaid, and Swagger macros to Runs on Atlassian (Forge Zero-Egress) before January 2027.",
  openGraph: {
    title:
      "Migrating Confluence Markdown, Mermaid & OpenAPI Macros from Connect to Forge",
    description:
      "Practical checklist for Confluence Cloud admins transitioning to Runs on Atlassian zero-egress documentation macros ahead of Atlassian Connect End of Support.",
    url: "https://cairnolabs.com/docs/connect-to-forge-migration/",
    images: ["/og-cairno-docs.png"],
  },
};

const COMPARISON_ROWS = [
  {
    dimension: "Execution Architecture",
    legacy: "Atlassian Connect iframe calling vendor-operated external servers",
    cairno: "Atlassian Forge Custom UI — 100% client-side + Forge KVS (Runs on Atlassian)",
  },
  {
    dimension: "External Data Egress",
    legacy: "Sends page macro payloads to third-party infrastructure for rendering or storage",
    cairno: "Zero external egress — no permissions.external in manifest.yml",
  },
  {
    dimension: "Security & Infosec Review",
    legacy: "Requires vendor sub-processor review, SOC2/pentest vetting, and firewall checks",
    cairno: "Minimal scopes (storage:app only); data stays strictly within your Atlassian boundary",
  },
  {
    dimension: "Formats Included",
    legacy: "Often split across 2–3 separate paid apps (Markdown, Mermaid, Swagger/OpenAPI)",
    cairno: "Markdown (GFM), Mermaid diagrams, and read-only OpenAPI 3.x in one macro",
  },
  {
    dimension: "Confluence UX Edge Cases",
    legacy: "Common complaints: broken PDF exports, collapsed Expand-macro SVGs, harsh light cards in Dark Mode",
    cairno: "Native Dark Mode sync, Expand-macro ResizeObserver recovery, 1-click SVG & 2x PNG export",
  },
  {
    dimension: "Pricing (100 Users)",
    legacy: "Typically $1,000–$1,400+/year across legacy vendor suites",
    cairno: "Free forever (≤10 users) · $0.55/user/month ($55/mo @ 100 users)",
  },
];

const MIGRATION_STEPS = [
  {
    step: "1",
    title: "Install Cairno Docs Side-by-Side (Zero Downtime)",
    body: "Install Cairno Docs from the Atlassian Marketplace while your existing Connect macro remains active. Forge macros coexist cleanly alongside legacy Connect apps with no macro key conflicts, so existing Confluence pages stay readable during the transition.",
  },
  {
    step: "2",
    title: "Audit High-Traffic Engineering & Architecture Spaces",
    body: "Use Confluence search or Macro Usage reporting (Settings → Macro Usage) to identify which spaces rely on legacy Markdown, Mermaid, or Swagger/OpenAPI macros. Start with actively maintained RFCs, onboarding docs, and API reference pages.",
  },
  {
    step: "3",
    title: "Move Source Definitions into Cairno Docs",
    body: "Because each third-party vendor stores macro bodies in its own proprietary schema, copy the plain-text Markdown, Mermaid, or OpenAPI YAML/JSON source into a Cairno Docs macro (/cairno) using the 50/50 live Split-Pane Editor. Documents up to 8 KB stay inline in Confluence's native macro config (preserving page version history); specs up to 200 KB store securely in Atlassian-hosted Forge KVS.",
  },
  {
    step: "4",
    title: "Verify Dark Mode, Expand Macros & Diagram Exports",
    body: "Publish the updated page and confirm three items that commonly break on legacy macros: switch Confluence between Light and Dark themes, test any Mermaid diagram nested inside an Expand macro, and download a crisp SVG or 2x PNG export if your team shares docs in slides or PDFs.",
  },
  {
    step: "5",
    title: "Consolidate Subscriptions & Retire Legacy Connect Apps",
    body: "Once active spaces are moved and verified, cancel redundant Connect app subscriptions before renewal and uninstall the legacy apps from Apps → Manage apps. Your documentation now runs strictly inside Atlassian's security boundary.",
  },
];

const FAQS = [
  {
    q: "Why does Atlassian Connect End of Support (January 31, 2027) matter for documentation macros?",
    a: "Atlassian is sunsetting the Connect framework in favor of Forge. Legacy Connect apps require external servers and either face deprecation or complex vendor migrations. Moving documentation macros to a native Runs on Atlassian Forge app eliminates external vendor hosting risk and simplifies annual security reviews.",
  },
  {
    q: "Is there a 1-click automated converter from Appfire or Stratus Connect macros?",
    a: "Confluence Cloud does not allow one Forge app to silently rewrite another vendor's private macro storage format without broad write scopes. Cairno Docs deliberately requests only storage:app (zero broad page-write permissions) to stay strictly zero-egress. Side-by-side migration lets teams move active pages cleanly while keeping plain-text Markdown, Mermaid, and OpenAPI source portable.",
  },
  {
    q: "Does Cairno Docs support importing Markdown or OpenAPI specs from GitHub URLs?",
    a: "No—by design in v1. Fetching external URLs requires declaring external egress permissions in Forge, which breaks pure zero-egress posture and introduces OAuth token management. Every byte in Cairno Docs stays inside your Atlassian Cloud boundary.",
  },
  {
    q: "How does licensing work while we evaluate or migrate?",
    a: "Sites with up to 10 Confluence users are free forever. Sites with 11+ users receive a standard 30-day free Marketplace evaluation before billing ($0.55/user/month for 11–100 users, with progressive volume tiers above 100). If a trial or license ever lapses, Cairno Docs switches to Read-Only Grace Mode—your diagrams and docs remain visible and never lock you out.",
  },
];

export default function ConnectToForgeMigrationPage() {
  return (
    <Flex
      direction="column"
      minH="100vh"
      bg="var(--cairno-bg-canvas)"
      color="var(--cairno-fg-primary)"
    >
      <Navbar />

      <Box as="main" flex="1">
        {/* HERO */}
        <Box
          as="section"
          className="cairno-dot-grid"
          borderBottom="1px solid"
          borderColor="var(--cairno-border)"
          py={{ base: 12, md: 16 }}
        >
          <Container maxW="980px" px={{ base: 4, md: 6 }}>
            <VStack align="flex-start" gap={4}>
              <HStack gap={3} wrap="wrap" fontSize="xs">
                <Link href="/docs/" className="cairno-inline-link">
                  ← All Product Docs
                </Link>
                <Text color="var(--cairno-fg-muted)">/</Text>
                <Link href="/docs/cairno-docs/" className="cairno-inline-link">
                  Cairno Docs Guide
                </Link>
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
                  color="var(--cairno-ochre)"
                  fontSize="11px"
                  fontWeight="600"
                >
                  CONNECT EOS · JANUARY 31, 2027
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
                  RUNS ON ATLASSIAN · FORGE ZERO-EGRESS
                </Badge>
              </HStack>

              <Heading
                as="h1"
                fontSize={{ base: "2xl", sm: "3xl", md: "42px" }}
                lineHeight="1.12"
                letterSpacing="-0.03em"
              >
                Migrating Confluence Markdown, Mermaid &amp; OpenAPI Macros from Connect to Forge
              </Heading>

              <Text
                fontSize={{ base: "md", md: "lg" }}
                lineHeight="1.65"
                color="var(--cairno-fg-secondary)"
                maxW="760px"
              >
                A practical, zero-downtime checklist for Confluence Cloud admins replacing legacy
                Connect documentation apps with a single{" "}
                <Box as="strong" color="var(--cairno-fg-primary)">
                  Runs on Atlassian (Zero-Egress)
                </Box>{" "}
                macro before Atlassian Connect End of Support.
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
                      <Text>Install Cairno Docs on Marketplace</Text>
                      <ExternalLink size={15} />
                    </HStack>
                  </Button>
                </a>
                <Link href="/docs/cairno-docs/" style={{ textDecoration: "none" }}>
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
                      <Text>Full Cairno Docs Reference</Text>
                      <ArrowRight size={15} />
                    </HStack>
                  </Button>
                </Link>
              </HStack>
            </VStack>
          </Container>
        </Box>

        <Container maxW="980px" px={{ base: 4, md: 6 }} py={{ base: 10, md: 14 }}>
          <VStack align="stretch" gap={10}>
            {/* WHY MIGRATE */}
            <Box
              p={{ base: 6, md: 8 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <VStack align="stretch" gap={5}>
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
                    WHY TEAMS ARE SWITCHING NOW
                  </Text>
                  <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="-0.02em">
                    Three Triggers Pushing Confluence Teams to Forge Zero-Egress
                  </Heading>
                </Box>

                <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={4}>
                  {[
                    {
                      icon: GitBranch,
                      title: "Connect EOS (Jan 31, 2027)",
                      desc: "Legacy Connect macros rely on an expiring platform model. Moving now avoids rushed procurement during Q1 audits.",
                    },
                    {
                      icon: ServerOff,
                      title: "Infosec Zero-Egress Mandates",
                      desc: "Security teams increasingly block apps that forward architecture diagrams and API specs to third-party servers.",
                    },
                    {
                      icon: Lock,
                      title: "App Consolidation & Cost",
                      desc: "Replace separate Markdown, Mermaid, and Swagger add-ons with one predictable Forge app ($0 ≤10 users · $0.55/usr/mo).",
                    },
                  ].map(({ icon: Icon, title, desc }) => (
                    <Box
                      key={title}
                      p={5}
                      borderRadius="12px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <Box color="var(--cairno-accent)" mb={2.5}>
                        <Icon size={20} />
                      </Box>
                      <Heading as="h3" fontSize="md" mb={1.5}>
                        {title}
                      </Heading>
                      <Text fontSize="sm" lineHeight="1.65" color="var(--cairno-fg-secondary)">
                        {desc}
                      </Text>
                    </Box>
                  ))}
                </Grid>
              </VStack>
            </Box>

            {/* ARCHITECTURAL COMPARISON */}
            <Box
              p={{ base: 6, md: 8 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <VStack align="stretch" gap={5}>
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
                    ARCHITECTURE COMPARISON
                  </Text>
                  <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="-0.02em">
                    Legacy Connect Macros vs. Cairno Docs (Runs on Atlassian)
                  </Heading>
                </Box>

                <Box overflowX="auto">
                  <Box
                    as="table"
                    w="100%"
                    borderCollapse="collapse"
                    fontSize="sm"
                    style={{ minWidth: "620px" }}
                  >
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--cairno-border-strong)" }}>
                        <th style={{ textAlign: "left", padding: "12px 10px", fontWeight: 700 }}>
                          Dimension
                        </th>
                        <th style={{ textAlign: "left", padding: "12px 10px", fontWeight: 700 }}>
                          Legacy Connect / External-Server Macros
                        </th>
                        <th
                          style={{
                            textAlign: "left",
                            padding: "12px 10px",
                            fontWeight: 700,
                            color: "var(--cairno-accent)",
                          }}
                        >
                          Cairno Docs (Forge Zero-Egress)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map((row) => (
                        <tr
                          key={row.dimension}
                          style={{ borderBottom: "1px solid var(--cairno-border)" }}
                        >
                          <td style={{ padding: "12px 10px", fontWeight: 600, verticalAlign: "top" }}>
                            {row.dimension}
                          </td>
                          <td
                            style={{
                              padding: "12px 10px",
                              color: "var(--cairno-fg-secondary)",
                              verticalAlign: "top",
                            }}
                          >
                            {row.legacy}
                          </td>
                          <td
                            style={{
                              padding: "12px 10px",
                              color: "var(--cairno-fg-primary)",
                              verticalAlign: "top",
                            }}
                          >
                            {row.cairno}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Box>
                </Box>
              </VStack>
            </Box>

            {/* STEP-BY-STEP CHECKLIST */}
            <Box
              p={{ base: 6, md: 8 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <VStack align="stretch" gap={5}>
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
                    ZERO-DOWNTIME PLAYBOOK
                  </Text>
                  <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="-0.02em">
                    5-Step Side-by-Side Migration Checklist
                  </Heading>
                </Box>

                <VStack align="stretch" gap={3.5}>
                  {MIGRATION_STEPS.map(({ step, title, body }) => (
                    <HStack
                      key={step}
                      gap={4}
                      align="flex-start"
                      p={5}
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
                        mt="2px"
                      >
                        {step}
                      </Box>
                      <Box>
                        <Heading as="h3" fontSize="md" mb={1.5}>
                          {title}
                        </Heading>
                        <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                          {body}
                        </Text>
                      </Box>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
            </Box>

            {/* SECURITY VERIFICATION NOTE */}
            <Box
              p={{ base: 6, md: 8 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border-strong)"
              bg="var(--cairno-bg-subtle)"
            >
              <VStack align="flex-start" gap={3}>
                <HStack gap={2} color="var(--cairno-accent)">
                  <ShieldCheck size={18} />
                  <Text className="cairno-mono" fontSize="xs" fontWeight="700" textTransform="uppercase">
                    For Security &amp; Compliance Teams
                  </Text>
                </HStack>
                <Heading as="h2" fontSize="lg">
                  Need Vendor Security Documentation for Procurement?
                </Heading>
                <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                  Cairno Docs is built on Atlassian Forge with zero external servers, zero analytics
                  beacons, and Atlassian-hosted Data Residency support. Share our trust documents
                  directly with your Infosec team:
                </Text>
                <HStack gap={4} wrap="wrap" fontSize="sm" pt={1}>
                  <Link href="/security/" className="cairno-inline-link">
                    Security &amp; Zero-Egress Architecture
                  </Link>
                  <Link href="/dpa/" className="cairno-inline-link">
                    GDPR Data Processing Addendum (DPA)
                  </Link>
                  <Link href="/privacy/" className="cairno-inline-link">
                    Privacy Policy
                  </Link>
                  <Link href="/sla/" className="cairno-inline-link">
                    Support SLA
                  </Link>
                </HStack>
              </VStack>
            </Box>

            {/* FAQ */}
            <Box
              p={{ base: 6, md: 8 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <VStack align="stretch" gap={5}>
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
                    FREQUENTLY ASKED QUESTIONS
                  </Text>
                  <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="-0.02em">
                    Honest Answers Before You Migrate
                  </Heading>
                </Box>

                <VStack align="stretch" gap={4}>
                  {FAQS.map(({ q, a }) => (
                    <Box
                      key={q}
                      p={5}
                      borderRadius="12px"
                      border="1px solid"
                      borderColor="var(--cairno-border)"
                      bg="var(--cairno-bg-subtle)"
                    >
                      <HStack gap={2} align="flex-start" mb={1.5}>
                        <Box color="var(--cairno-accent)" pt="3px" flexShrink={0}>
                          <Check size={15} />
                        </Box>
                        <Heading as="h3" fontSize="md">
                          {q}
                        </Heading>
                      </HStack>
                      <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)" pl={6}>
                        {a}
                      </Text>
                    </Box>
                  ))}
                </VStack>
              </VStack>
            </Box>

            {/* BOTTOM CTA */}
            <Box
              p={{ base: 6, md: 8 }}
              borderRadius="18px"
              border="1px solid"
              borderColor="var(--cairno-border-strong)"
              bg="var(--cairno-bg-surface)"
              boxShadow="var(--cairno-shadow-card)"
            >
              <Flex
                direction={{ base: "column", md: "row" }}
                justify="space-between"
                align={{ base: "flex-start", md: "center" }}
                gap={5}
              >
                <Box maxW="580px">
                  <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} mb={2}>
                    Test Cairno Docs Side-by-Side Today
                  </Heading>
                  <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                    Free forever for teams up to 10 Confluence users; 30-day free trial for larger
                    sites. Need help planning a space migration? Email{" "}
                    <a href="mailto:support@cairnolabs.com" className="cairno-inline-link">
                      support@cairnolabs.com
                    </a>
                    .
                  </Text>
                </Box>

                <a
                  href={CAIRNO_DOCS_MARKETPLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", flexShrink: 0 }}
                >
                  <Button
                    size="lg"
                    borderRadius="12px"
                    px={6}
                    bg="var(--cairno-accent)"
                    color="var(--cairno-accent-fg)"
                    fontWeight="600"
                    _hover={{ bg: "var(--cairno-accent-hover)" }}
                  >
                    <HStack gap={2}>
                      <Text>Open on Marketplace</Text>
                      <ExternalLink size={16} />
                    </HStack>
                  </Button>
                </a>
              </Flex>
            </Box>
          </VStack>
        </Container>
      </Box>

      <Footer />
    </Flex>
  );
}
