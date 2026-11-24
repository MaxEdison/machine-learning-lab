import type { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="app-layout">
      <header>
        <nav>
          <h2>My React App</h2>
        </nav>
      </header>

      {children}

      <footer>
        <p>© 2026 My React App</p>
      </footer>
    </div>
  );
}

export default MainLayout;