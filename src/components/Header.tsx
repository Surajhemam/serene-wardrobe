import './Header.css';

interface HeaderProps {
  collectionLabel?: string;
  seasonLabel?: string;
}

const NAV_LINKS = [
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Collections', href: '#collections' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Atelier', href: '#atelier' },
];

export function Header({
  collectionLabel = 'Capsule 04 — Quiet Form',
  seasonLabel = 'Autumn / Winter ’26',
}: HeaderProps) {
  return (
    <header className="serene-header">
      <div className="serene-header__inner">
        <nav className="serene-header__nav" aria-label="Primary">
          <ul className="serene-header__nav-list">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="serene-header__nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#top" className="serene-header__wordmark" aria-label="SÉRÉNE Home">
          SÉRÉNE
        </a>

        <div className="serene-header__collection" aria-label="Current collection">
          <span className="serene-header__season">{seasonLabel}</span>
          <span className="serene-header__divider" aria-hidden="true">
            /
          </span>
          <span className="serene-header__capsule">{collectionLabel}</span>
        </div>
      </div>
    </header>
  );
}
