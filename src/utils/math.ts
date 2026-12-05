import katex from 'katex';

/**
 * Renders LaTeX delimiters (`$$...$$`, `\[...\]`, `\(...\)`, `$...$`) inside a
 * string to KaTeX HTML at build time, while preserving escaped `\$` as a literal `$`.
 */
export function renderMath(input: string): string {
  if (!input) return '';

  const tokenRegex =
    /\\\$|\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$(?!\s)((?:\\\$|[^$\n])+?)(?<!\s)\$(?!\d)/g;

  return input.replace(
    tokenRegex,
    (match, displayDollar, displayBracket, inlineParen, inlineDollar) => {
      if (match === '\\$') {
        return '$';
      }
      if (displayDollar !== undefined) {
        return katex.renderToString(displayDollar.trim(), {
          displayMode: true,
          throwOnError: false,
        });
      }
      if (displayBracket !== undefined) {
        return katex.renderToString(displayBracket.trim(), {
          displayMode: true,
          throwOnError: false,
        });
      }
      if (inlineParen !== undefined) {
        return katex.renderToString(inlineParen.trim(), {
          displayMode: false,
          throwOnError: false,
        });
      }
      if (inlineDollar !== undefined) {
        return katex.renderToString(inlineDollar.trim(), {
          displayMode: false,
          throwOnError: false,
        });
      }
      return match;
    }
  );
}

/**
 * Extracts the final path segment (without extension) from a content entry ID,
 * e.g. `psat-prep/quadratics` -> `quadratics`.
 */
export function getEntrySlug(id: string): string {
  const withoutExt = id.replace(/\.[^/.]+$/, '');
  const parts = withoutExt.split('/');
  return parts[parts.length - 1] ?? withoutExt;
}
