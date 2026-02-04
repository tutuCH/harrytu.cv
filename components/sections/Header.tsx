export function Header() {
  return (
    <>
      <header className="flex h-16 w-full items-center justify-between px-10">
        <div className="flex items-center gap-3">
          <span className="font-jetbrains text-xl font-bold text-[var(--green-primary)]">
            &gt;
          </span>
          <span className="font-jetbrains text-base font-medium text-[var(--white-primary)]">
            harry.tu
          </span>
          <div className="h-5 w-0.5 bg-[var(--green-primary)]" />
        </div>

        <nav className="flex items-center gap-8">
          <a
            href="#about"
            className="font-jetbrains text-[13px] font-normal text-[var(--gray-500)] hover:text-[var(--white-primary)] transition-colors"
          >
            // about
          </a>
          <a
            href="#projects"
            className="font-jetbrains text-[13px] font-normal text-[var(--gray-500)] hover:text-[var(--white-primary)] transition-colors"
          >
            // projects
          </a>
          <a
            href="#contact"
            className="font-jetbrains text-[13px] font-normal text-[var(--green-primary)] hover:text-[var(--white-primary)] transition-colors"
          >
            $ contact
          </a>
        </nav>
      </header>

      <div className="h-px w-full bg-[var(--border)]" />
    </>
  );
}
