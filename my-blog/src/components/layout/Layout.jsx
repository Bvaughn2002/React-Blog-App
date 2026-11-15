const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
];

export function Header({ page, onNavigate }) {
    return (
        <header className="site-header">
            <div className="header-inner">
                <h1>My Blog</h1>

                <nav aria-label="Main Navigation">
                    {links.map(({ id, label }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            aria-current={page === id ? "page" : undefined}
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate(id);
                            }}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}

const currentYear = new Date().getFullYear();

export function Footer() {
    return (
        <footer className="site-footer">
            <p>&copy; {currentYear} My Blog</p>
        </footer>
    );
}
