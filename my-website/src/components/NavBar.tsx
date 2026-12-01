import logo from '../assets/logo.png';

type NavBarProps = {
  className?: string;
};

export default function NavBar({ className = '' }: NavBarProps) {
  return (
    <header className={`navBar ${className}`}>
      <img src={logo} alt="Logo" className="logo" />
      <nav className="navLinks" aria-label="Main navigation">
        <a href="#mission">Mission</a>
        <a href="#pricing">Pricing</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
