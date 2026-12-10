"use client";

import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { buildHeadingIds } from "@/lib/slug";

/**
 * Renders one legal document (Markdown) with the site's typography.
 *
 * react-markdown needs the client runtime, so this is a client component; the
 * Markdown string is read at build time by the page (server side) and passed
 * down, so the HTML is still prerendered and indexable.
 *
 * Every heading gets a stable anchor id (see `buildHeadingIds`), and tables are
 * wrapped in a scrollable container so a wide table never overflows the page.
 */
type HastNode = { children?: HastNode[]; value?: string };

/** Plain text of a hast node, used to look a heading's anchor id up. */
function nodeText(node?: HastNode): string {
  if (!node) {
    return "";
  }
  if (typeof node.value === "string") {
    return node.value;
  }
  return (node.children ?? []).map(nodeText).join("");
}

/** react-markdown hands its own `node` down; React must never receive it. */
function withoutNode<T extends { node?: unknown }>(props: T): Omit<T, "node"> {
  const { node, ...rest } = props;
  void node;
  return rest;
}

export function LegalDocument({ markdown }: { markdown: string }) {
  const headingIds = buildHeadingIds(markdown);
  const idOf = (node?: HastNode) => headingIds.get(nodeText(node).trim());

  const components: Components = {
    h1: ({ node, children, ...rest }) => (
      <h1 className="legal-page__title" id={idOf(node)} {...rest}>
        {children}
      </h1>
    ),
    h2: ({ node, children, ...rest }) => (
      <h2 className="legal-page__h2" id={idOf(node)} {...rest}>
        {children}
      </h2>
    ),
    h3: ({ node, children, ...rest }) => (
      <h3 className="legal-page__h3" id={idOf(node)} {...rest}>
        {children}
      </h3>
    ),
    h4: ({ node, children, ...rest }) => (
      <h4 className="legal-page__h3" id={idOf(node)} {...rest}>
        {children}
      </h4>
    ),
    table: (props) => (
      <div className="legal-page__table-wrap">
        <table className="legal-page__table" {...withoutNode(props)} />
      </div>
    ),
    a: (props) => {
      const isExternal = !!props.href && /^https?:\/\//.test(props.href);
      return (
        <a
          {...withoutNode(props)}
          {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
        />
      );
    },
  };

  return (
    <div className="legal-page__body">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </Markdown>
    </div>
  );
}
