// A template (unlike a layout) re-mounts on every navigation, so the
// blur-in animation replays on each page change. The navbar and footer
// live in layout.js, so only the page content animates.
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>
}
