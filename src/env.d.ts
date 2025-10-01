/// <reference types="astro/client" />

// Basic Markdown component support
declare module '*.md' {
  import type { AstroComponent } from 'astro';

  interface MarkdownInstance<T extends Record<string, any>> {
    /** frontmatter from the markdown file */
    frontmatter: T;
    /** file URL (e.g. /src/content/about.md) */
    file: string;
    /** Astro component */
    default: AstroComponent;
  }

  const Component: MarkdownInstance<any>;
  export default Component;
}
