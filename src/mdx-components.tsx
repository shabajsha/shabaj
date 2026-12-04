import type { MDXComponents } from "mdx/types";

// Notes are styled by the `prose-note` wrapper; the only override is letting wide tables
// scroll sideways on small screens instead of breaking the layout.
const components: MDXComponents = {
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
