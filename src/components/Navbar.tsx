import { Fragment } from 'react';

export type NavDestination = 'Labs' | 'Studio' | 'Openings' | 'Shop' | 'Contact';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onSelectDestination: (destination: NavDestination) => void;
  onResetHome: () => void;
}

const NAV_LINKS: Exclude<NavDestination, 'Contact'>[] = [
  'Labs',
  'Studio',
  'Openings',
  'Shop',
];

export function Navbar({
  menuOpen,
  onToggleMenu,
  onSelectDestination,
  onResetHome,
}: NavbarProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    destination: NavDestination
  ) => {
    event.preventDefault();
    onSelectDestination(destination);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        {/* Logo (left) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onResetHome();
          }}
          className="flex items-center gap-3 text-white whitespace-nowrap shrink-0"
        >
          <span className="font-[family-name:var(--font-heading)] text-[21px] sm:text-[26px] tracking-tight text-white">
            Mainframe®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-white select-none tracking-[-0.02em] leading-none"
          >
            ✳︎
          </span>
        </a>

        {/* Desktop nav links (center) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center text-[23px] text-white"
        >
          {NAV_LINKS.map((label, index) => (
            <Fragment key={label}>
              <a
                href={`#${label.toLowerCase()}`}
                onClick={(e) => handleLinkClick(e, label)}
                className="hover:opacity-60 transition-opacity whitespace-nowrap shrink-0"
              >
                {label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="whitespace-pre">
                  {', '}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        {/* Desktop CTA (right) */}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, 'Contact')}
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0"
        >
          Get in touch
        </a>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden relative z-20 flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 min-w-[44px] min-h-[44px] cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay (z-index: 9) */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-black/90 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col items-start gap-8">
          {NAV_LINKS.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => handleLinkClick(e, label)}
              className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => handleLinkClick(e, 'Contact')}
            className="text-[32px] font-medium text-white underline underline-offset-2 hover:opacity-60 transition-opacity"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </>
  );
}
