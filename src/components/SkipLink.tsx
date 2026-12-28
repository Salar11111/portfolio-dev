'use client';

export default function SkipLink() {
  function onSkip(e: React.MouseEvent<HTMLAnchorElement>) {
    const main = document.getElementById('main');
    if (!main) return;
    e.preventDefault();
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    main.focus();
    main.scrollIntoView();
  }

  return (
    <a href="#main" className="skipLink" onClick={onSkip}>
      Skip to content
    </a>
  );
}
