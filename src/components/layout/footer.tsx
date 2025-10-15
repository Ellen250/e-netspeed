"use client";

export function Footer() {
  return (
    <footer className="w-full p-4 text-center z-10">
      <p className="text-sm text-muted-foreground">
        Developed by{" "}
        <a
          href="https://imanzilutfy.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent hover:underline"
        >
          Imanzi Lutfy (Ellen Cody)
        </a>
      </p>
    </footer>
  );
}