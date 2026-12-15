import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAIRNO_DOCS_MARKETPLACE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title:
    "Mermaid Diagrams in Confluence Cloud: Dark Mode, Expand Macros & Crisp Exports | Cairno Labs",
  description:
    "A 2-minute guide to keeping Mermaid diagrams readable in Confluence Cloud: fix collapsed Expand macros, broken Dark Mode colors, and blurry PDF exports with zero external servers.",
  openGraph: {
    title: "Mermaid Diagrams in Confluence Cloud: Dark Mode, Expand & Exports",
    description:
      "Fix the 3 most common Mermaid pain points in Confluence Cloud using a Runs on Atlassian zero-egress Forge macro.",
    url: "https://cairnolabs.com/docs/mermaid-confluence-guide/",
    images: ["/og-cairno-docs.png"],
  },
};

const PAIN_POINTS = [
  {
    issue: "Collapsed or tiny diagram inside Expand macros",
    why: "When a page loads with an Expand block closed, its width is 0px, so basic Mermaid macros calculate a broken SVG viewport.",
    fix: "Cairno Docs watches container visibility (ResizeObserver + IntersectionObserver) and re-renders cleanly as soon as a reader opens the Expand block.",
  },
  {
    issue: "Unreadable colors in Confluence Dark Mode",
    why: "Hard-coded light backgrounds and dark text stay bright white when teammates switch Confluence to Dark Mode.",
    fix: "Live theme sync via Atlassian Forge's theme API adapts diagram palettes automatically for every viewer—no manual re-editing.",
  },
  {
    issue: "Blurry screenshots or broken PDF exports",
    why: "Sharing an architecture diagram in a slide deck or customer PDF often means taking low-res screenshots.",
    fix: "1-click client-side SVG and 2x Retina PNG export right from the Confluence macro toolbar, plus built-in Zoom, Pan, and Fullscreen.",
  },
];

const QUICK_EXAMPLE = `flowchart LR
  User["Confluence Viewer"] --> Macro["Cairno Docs Macro"]
  Macro --> Browser["100% In-Browser Mermaid Render"]
  Browser --> Export["1-Click SVG / 2x PNG Export"]`;

export default function MermaidConfluenceGuidePage() {
  return (
    <Flex
      direction="column"
      minH="100vh"
      bg="var(--cairno-bg-canvas)"
      color="var(--cairno-fg-primary)"
    >
      <Navbar />

      <Box as="main" flex="1">
        <Box
          as="section"
          className="cairno-dot-grid"
          borderBottom="1px solid"
          borderColor="var(--cairno-border)"
          py={{ base: 10, md: 14 }}
        >
          <Container maxW="880px" px={{ base: 4, md: 6 }}>
            <VStack align="flex-start" gap={4}>
              <HStack gap={3} wrap="wrap" fontSize="xs">
                <Link href="/docs/" className="cairno-inline-link">
                  ← Quick Guides
                </Link>
                <Text color="var(--cairno-fg-muted)">/</Text>
                <Link href="/docs/cairno-docs/" className="cairno-inline-link">
                  Cairno Docs Reference
                </Link>
              </HStack>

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
                2-MIN GUIDE · MERMAID IN CONFLUENCE CLOUD
              </Badge>

              <Heading
                as="h1"
                fontSize={{ base: "2xl", sm: "3xl", md: "40px" }}
                lineHeight="1.14"
                letterSpacing="-0.03em"
              >
                Mermaid Diagrams in Confluence Cloud That Don&apos;t Break in Dark Mode or Expand
                Macros
              </Heading>

              <Text fontSize={{ base: "md", md: "lg" }} lineHeight="1.65" color="var(--cairno-fg-secondary)">
                Mermaid lets teams version diagrams as plain text—flowcharts, sequence diagrams,
                ERDs, Gantt charts, and C4 views—without dragging boxes around. Here is how to avoid
                the three glitches that frustrate Confluence readers most.
              </Text>
            </VStack>
          </Container>
        </Box>

        <Container maxW="880px" px={{ base: 4, md: 6 }} py={{ base: 10, md: 12 }}>
          <VStack align="stretch" gap={8}>
            {/* TL;DR FOR NON-DEVS & DEVS */}
            <Box
              p={6}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border-strong)"
              bg="var(--cairno-bg-surface)"
            >
              <Text
                className="cairno-mono"
                fontSize="11px"
                textTransform="uppercase"
                letterSpacing="0.1em"
                color="var(--cairno-ochre)"
                fontWeight="700"
                mb={3}
              >
                TL;DR — WHAT MATTERS FOR YOUR TEAM
              </Text>
              <VStack align="stretch" gap={2.5} fontSize="sm" color="var(--cairno-fg-secondary)">
                {[
                  "Your diagrams never leave Atlassian: everything renders locally in the browser (Runs on Atlassian, zero external servers).",
                  "Readable for everyone: automatic Confluence Dark Mode sync and instant recovery inside collapsed Expand macros.",
                  "Easy to reuse outside Confluence: download crisp SVG or 2x Retina PNG files in one click.",
                ].map((item) => (
                  <HStack key={item} gap={2.5} align="flex-start">
                    <Box color="var(--cairno-accent)" pt="3px" flexShrink={0}>
                      <Check size={15} />
                    </Box>
                    <Text>{item}</Text>
                  </HStack>
                ))}
              </VStack>
            </Box>

            {/* 3 COMMON ISSUES */}
            <Box
              p={{ base: 6, md: 7 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <Heading as="h2" fontSize="xl" letterSpacing="-0.02em" mb={4}>
                The 3 Classic Confluence Mermaid Headaches (Fixed)
              </Heading>
              <VStack align="stretch" gap={3.5}>
                {PAIN_POINTS.map(({ issue, why, fix }) => (
                  <Box
                    key={issue}
                    p={4}
                    borderRadius="12px"
                    border="1px solid"
                    borderColor="var(--cairno-border)"
                    bg="var(--cairno-bg-subtle)"
                  >
                    <Heading as="h3" fontSize="md" mb={1.5}>
                      {issue}
                    </Heading>
                    <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.65" mb={1.5}>
                      <Box as="strong" color="var(--cairno-fg-primary)">
                        Why it happens:
                      </Box>{" "}
                      {why}
                    </Text>
                    <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.65">
                      <Box as="strong" color="var(--cairno-accent)">
                        How Cairno Docs handles it:
                      </Box>{" "}
                      {fix}
                    </Text>
                  </Box>
                ))}
              </VStack>
            </Box>

            {/* QUICK EXAMPLE */}
            <Box
              p={{ base: 6, md: 7 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <Heading as="h2" fontSize="xl" letterSpacing="-0.02em" mb={2}>
                Try It in 30 Seconds
              </Heading>
              <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.7" mb={4}>
                Type <code className="cairno-mono">/cairno</code> on any Confluence page, switch to{" "}
                <strong>Mermaid</strong> in the 50/50 split-pane editor, and paste a snippet like
                this:
              </Text>
              <Box
                as="pre"
                p={4}
                borderRadius="12px"
                border="1px solid"
                borderColor="var(--cairno-border)"
                bg="var(--cairno-bg-code)"
                overflowX="auto"
                fontSize="xs"
                lineHeight="1.65"
                className="cairno-mono"
              >
                <code>{QUICK_EXAMPLE}</code>
              </Box>
            </Box>

            {/* CTA */}
            <Flex
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "flex-start", md: "center" }}
              gap={4}
              p={6}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border-strong)"
              bg="var(--cairno-bg-surface)"
            >
              <Box maxW="520px">
                <Heading as="h2" fontSize="lg" mb={1}>
                  Free Forever for Teams up to 10 Users
                </Heading>
                <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.6">
                  Includes Markdown, Mermaid, and OpenAPI 3.x in one zero-egress Forge macro
                  ($0.55/user/mo for larger teams).
                </Text>
              </Box>
              <HStack gap={3} wrap="wrap">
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
                      <Text>Install on Marketplace</Text>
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
                    color="var(--cairno-fg-primary)"
                    _hover={{ bg: "var(--cairno-bg-subtle)" }}
                  >
                    <HStack gap={1.5}>
                      <Text>Full Docs</Text>
                      <ArrowRight size={14} />
                    </HStack>
                  </Button>
                </Link>
              </HStack>
            </Flex>
          </VStack>
        </Container>
      </Box>

      <Footer />
    </Flex>
  );
}
