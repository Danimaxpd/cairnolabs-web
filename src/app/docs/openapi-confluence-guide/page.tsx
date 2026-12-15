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
import { ArrowRight, Check, ExternalLink, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CAIRNO_DOCS_MARKETPLACE_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "OpenAPI & Swagger in Confluence (Zero-Egress) | Cairno Labs",
  description:
    "Document OpenAPI 3.x and Swagger specs inside Confluence Cloud without external servers. Read-only Runs on Atlassian Forge rendering.",
  alternates: {
    canonical: "/docs/openapi-confluence-guide/",
  },
  openGraph: {
    title: "OpenAPI & Swagger Docs in Confluence Cloud (Zero-Egress)",
    description:
      "Share clean, read-only OpenAPI 3.x documentation inside Confluence without sending internal API specs to third-party servers.",
    url: "https://cairnolabs.com/docs/openapi-confluence-guide/",
    images: ["/og-cairno-docs.png"],
  },
};

const STEPS = [
  {
    n: "1",
    title: "Paste YAML or JSON Directly into Confluence",
    desc: "Insert /cairno, pick OpenAPI, and paste your OpenAPI 3.x spec (up to 200 KB). Small specs store inline in Confluence macro config; larger specs store inside Atlassian-hosted Forge KVS.",
  },
  {
    n: "2",
    title: "Review Clean Tag Groups, Parameters & Examples",
    desc: "Cairno Docs renders endpoints grouped by tag with HTTP method badges, parameter tables, cycle-safe $ref schema resolution, and 1-click Copy JSON examples.",
  },
  {
    n: "3",
    title: "Pass Infosec Review Without Friction",
    desc: "Because rendering is read-only (no live 'Try it out' HTTP calls and zero external fetch permissions), internal routes and API schemas never leave your Atlassian Cloud boundary.",
  },
];

export default function OpenApiConfluenceGuidePage() {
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
                2-MIN GUIDE · OPENAPI / SWAGGER IN CONFLUENCE
              </Badge>

              <Heading
                as="h1"
                fontSize={{ base: "2xl", sm: "3xl", md: "40px" }}
                lineHeight="1.14"
                letterSpacing="-0.03em"
              >
                Document OpenAPI 3.x &amp; Swagger Specs in Confluence Without External Servers
              </Heading>

              <Text fontSize={{ base: "md", md: "lg" }} lineHeight="1.65" color="var(--cairno-fg-secondary)">
                Engineering, product, and partner teams love reading API docs right next to RFCs in
                Confluence—until security flags third-party Swagger hosting. Here is how zero-egress
                rendering solves both needs cleanly.
              </Text>
            </VStack>
          </Container>
        </Box>

        <Container maxW="880px" px={{ base: 4, md: 6 }} py={{ base: 10, md: 12 }}>
          <VStack align="stretch" gap={8}>
            {/* TL;DR */}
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
                TL;DR — WHY SECURITY &amp; PRODUCT TEAMS LIKE READ-ONLY ZERO-EGRESS
              </Text>
              <VStack align="stretch" gap={2.5} fontSize="sm" color="var(--cairno-fg-secondary)">
                {[
                  "Internal API contracts never leave Confluence Cloud (Runs on Atlassian, zero vendor backend).",
                  "Read-only by design: no 'Try it out' button means zero accidental CORS issues or leaked API keys inside Confluence.",
                  "Supports YAML & JSON OpenAPI 3.x specs up to 200 KB, synced automatically with Confluence Light & Dark Mode.",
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

            {/* 3 STEPS */}
            <Box
              p={{ base: 6, md: 7 }}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-surface)"
            >
              <Heading as="h2" fontSize="xl" letterSpacing="-0.02em" mb={4}>
                How It Works in 3 Steps
              </Heading>
              <VStack align="stretch" gap={3.5}>
                {STEPS.map(({ n, title, desc }) => (
                  <HStack
                    key={n}
                    gap={4}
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
                      mt="2px"
                    >
                      {n}
                    </Box>
                    <Box>
                      <Heading as="h3" fontSize="md" mb={1}>
                        {title}
                      </Heading>
                      <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.65">
                        {desc}
                      </Text>
                    </Box>
                  </HStack>
                ))}
              </VStack>
            </Box>

            {/* SECURITY NOTE */}
            <Box
              p={6}
              borderRadius="16px"
              border="1px solid"
              borderColor="var(--cairno-border)"
              bg="var(--cairno-bg-subtle)"
            >
              <HStack gap={2} color="var(--cairno-accent)" mb={2}>
                <ShieldCheck size={18} />
                <Text className="cairno-mono" fontSize="xs" fontWeight="700" textTransform="uppercase">
                  Procurement &amp; Security Check
                </Text>
              </HStack>
              <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.7" mb={2}>
                Need to share architecture details with your security officer? Review our{" "}
                <Link href="/security/" className="cairno-inline-link">
                  Zero-Egress Security Overview
                </Link>{" "}
                and{" "}
                <Link href="/dpa/" className="cairno-inline-link">
                  GDPR Data Processing Addendum
                </Link>
                .
              </Text>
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
                  Start Documenting APIs Safely Inside Confluence
                </Heading>
                <Text fontSize="sm" color="var(--cairno-fg-secondary)" lineHeight="1.6">
                  Free forever up to 10 users · 30-day free trial for larger Confluence Cloud sites.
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
