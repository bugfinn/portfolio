import ViewCounter from './ViewCounter';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--text-3)]">
      <div className="flex items-center justify-between">
        <span>© {year} Affan Naveed</span>
        <span className="tabular-nums">
          <ViewCounter />
        </span>
      </div>
    </footer>
  );
}
