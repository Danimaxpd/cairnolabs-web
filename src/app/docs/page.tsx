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
import { ArrowRight, BookOpen, ExternalLink, FileCode2, GitBranch, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAIRNO_DOCS_MARKETPLACE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Product Documentation — Cairno Labs",
  description:
    "Product-specific setup guides, use cases, architecture references, and troubleshooting for Cairno Labs apps.",
};

const PRODUCTS = [
  {
    slug: "cairno-docs",
    name: "Cairno Docs",
    platform: "Confluence Cloud · Atlassian Forge",
    badge: "Runs on Atlassian",
    summary:
      "Render GitHub-Flavored Markdown, Mermaid diagrams, and read-only OpenAPI 3.x specifications inside a single zero-egress Confluence macro.",
    highlights: [
      "Zero-config installation & setup",
      "Engineering RFC, diagram & API spec use cases",
      "Split-pane editor, SVG/PNG exports & hybrid storage limits",
    ],
    href: "/docs/cairno-docs/",
  },
];

export default function DocsHubPage() {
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
          py={{ base: 12, md: 16 }}
        >
          <Container maxW="1120px" px={{ base: 4, md: 6 }}>
            <VStack align="flex-start" gap={4} maxW="720px">
              <Link href="/" className="cairno-inline-link" style={{ fontSize: "0.825rem" }}>
                ← Back to Cairno Labs
              </Link>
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
                letterSpacing="0.06em"
              >
                PRODUCT DOCUMENTATION HUB
              </Badge>
              <Heading
                as="h1"
                fontSize={{ base: "3xl", md: "44px" }}
                lineHeight="1.1"
                letterSpacing="-0.03em"
              >
                Documentation by Product
              </Heading>
              <Text fontSize={{ base: "md", md: "lg" }} lineHeight="1.65" color="var(--cairno-fg-secondary)">
                Every Cairno Labs app ships with its own dedicated setup guide, real-world use cases,
                storage limits, and security reference. Select a product below to open its
                documentation.
              </Text>
            </VStack>
          </Container>
        </Box>

        <Box as="section" py={{ base: 12, md: 16 }}>
          <Container maxW="1120px" px={{ base: 4, md: 6 }}>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
              {PRODUCTS.map((product) => (
                <Box
                  key={product.slug}
                  p={{ base: 6, md: 7 }}
                  borderRadius="18px"
                  border="1px solid"
                  borderColor="var(--cairno-border)"
                  bg="var(--cairno-bg-surface)"
                  boxShadow="var(--cairno-shadow-card)"
                >
                  <VStack align="stretch" gap={4} h="100%">
                    <Flex justify="space-between" align="flex-start" gap={3} wrap="wrap">
                      <HStack gap={3}>
                        <Box
                          w={10}
                          h={10}
                          borderRadius="10px"
                          bg="var(--cairno-accent-soft)"
                          color="var(--cairno-accent)"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          flexShrink={0}
                        >
                          <FileCode2 size={20} />
                        </Box>
                        <Box>
                          <Heading as="h2" fontSize="xl" letterSpacing="-0.02em">
                            {product.name}
                          </Heading>
                          <Text className="cairno-mono" fontSize="11px" color="var(--cairno-fg-muted)">
                            {product.platform}
                          </Text>
                        </Box>
                      </HStack>

                      <Badge
                        className="cairno-mono"
                        px={2.5}
                        py={1}
                        borderRadius="8px"
                        bg="var(--cairno-accent-soft)"
                        color="var(--cairno-accent)"
                        fontSize="10px"
                        fontWeight="600"
                      >
                        {product.badge}
                      </Badge>
                    </Flex>

                    <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                      {product.summary}
                    </Text>

                    <VStack align="stretch" gap={1.5} fontSize="xs" color="var(--cairno-fg-muted)">
                      {product.highlights.map((item) => (
                        <HStack key={item} gap={2} align="flex-start">
                          <Box color="var(--cairno-ochre)" pt="2px">
                            <BookOpen size={13} />
                          </Box>
                          <Text>{item}</Text>
                        </HStack>
                      ))}
                    </VStack>

                    <HStack pt={2} mt="auto" gap={3} wrap="wrap">
                      <Link href={product.href} style={{ textDecoration: "none" }}>
                        <Button
                          size="md"
                          borderRadius="10px"
                          bg="var(--cairno-accent)"
                          color="var(--cairno-accent-fg)"
                          fontWeight="600"
                          _hover={{ bg: "var(--cairno-accent-hover)" }}
                        >
                          <HStack gap={2}>
                            <Text>Open {product.name} Docs</Text>
                            <ArrowRight size={15} />
                          </HStack>
                        </Button>
                      </Link>
                      <a
                        href={CAIRNO_DOCS_MARKETPLACE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "none" }}
                      >
                        <Button
                          size="md"
                          variant="outline"
                          borderRadius="10px"
                          borderColor="var(--cairno-border-strong)"
                          bg="var(--cairno-bg-canvas)"
                          color="var(--cairno-fg-primary)"
                          fontWeight="600"
                          _hover={{ bg: "var(--cairno-bg-subtle)" }}
                        >
                          <HStack gap={2}>
                            <Text>View on Marketplace</Text>
                            <ExternalLink size={14} />
                          </HStack>
                        </Button>
                      </a>
                    </HStack>
                  </VStack>
                </Box>
              ))}

              <Box
                p={{ base: 6, md: 7 }}
                borderRadius="18px"
                border="1px solid"
                borderColor="var(--cairno-border)"
                bg="var(--cairno-bg-surface)"
                boxShadow="var(--cairno-shadow-card)"
              >
                <VStack align="stretch" gap={4} h="100%">
                  <HStack gap={2} color="var(--cairno-ochre)">
                    <GitBranch size={18} />
                    <Text className="cairno-mono" fontSize="xs" fontWeight="700" textTransform="uppercase">
                      Migration Guide · Connect EOS Jan 2027
                    </Text>
                  </HStack>
                  <Heading as="h2" fontSize="xl" letterSpacing="-0.02em">
                    Moving from Connect Markdown &amp; Mermaid Macros to Runs on Atlassian
                  </Heading>
                  <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                    A practical, zero-downtime checklist for Confluence Cloud admins replacing
                    legacy Connect documentation macros with a zero-egress Forge alternative before
                    Atlassian Connect End of Support (January 31, 2027).
                  </Text>
                  <Box pt={2} mt="auto">
                    <Link href="/docs/connect-to-forge-migration/" style={{ textDecoration: "none" }}>
                      <Button
                        size="md"
                        variant="outline"
                        borderRadius="10px"
                        borderColor="var(--cairno-border-strong)"
                        bg="var(--cairno-bg-canvas)"
                        color="var(--cairno-fg-primary)"
                        fontWeight="600"
                        _hover={{ bg: "var(--cairno-bg-subtle)" }}
                      >
                        <HStack gap={2}>
                          <Text>Read Migration Guide</Text>
                          <ArrowRight size={15} />
                        </HStack>
                      </Button>
                    </Link>
                  </Box>
                </VStack>
              </Box>

              <Box
                p={{ base: 6, md: 7 }}
                borderRadius="18px"
                border="1px dashed"
                borderColor="var(--cairno-border-strong)"
                bg="var(--cairno-bg-subtle)"
              >
                <VStack align="flex-start" justify="center" gap={3} h="100%">
                  <HStack gap={2} color="var(--cairno-accent)">
                    <ShieldCheck size={18} />
                    <Text className="cairno-mono" fontSize="xs" fontWeight="700" textTransform="uppercase">
                      Shared Studio Trust Resources
                    </Text>
                  </HStack>
                  <Heading as="h2" fontSize="lg" letterSpacing="-0.02em">
                    Security, Privacy &amp; SLA across all Cairno Labs apps
                  </Heading>
                  <Text fontSize="sm" lineHeight="1.7" color="var(--cairno-fg-secondary)">
                    Need vendor-wide security review documentation or legal agreements? Review our
                    shared Zero-Egress architecture, Privacy Policy, DPA, and Support SLA.
                  </Text>
                  <HStack gap={4} wrap="wrap" pt={1} fontSize="sm">
                    <Link href="/security/" className="cairno-inline-link">
                      Security Architecture
                    </Link>
                    <Link href="/privacy/" className="cairno-inline-link">
                      Privacy Policy
                    </Link>
                    <Link href="/dpa/" className="cairno-inline-link">
                      DPA
                    </Link>
                    <Link href="/sla/" className="cairno-inline-link">
                      Support SLA
                    </Link>
                  </HStack>
                </VStack>
              </Box>
            </Grid>
          </Container>
        </Box>
      </Box>

      <Footer />
    </Flex>
  );
}
