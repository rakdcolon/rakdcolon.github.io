import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  return (
    <header>
      <a className="logo" href="#top" aria-label="Rohan Karamel, home">
        <svg viewBox="0 0 46 34" width="46" height="34" aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" d="M2 31V3h11q10 0 10 9 0 6-6.5 8L24 31h-6.5l-7-10.5H7.6V31zm5.6-15.2H13q4.3 0 4.3-4T13 7.8H7.6zM24 3h5.5v12L39 3h6.5L34.8 16.2 46 31h-7L29.5 18v13H24z" />
        </svg>
      </a>
      <nav aria-label="Main">
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
