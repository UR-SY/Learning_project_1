export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50">
      <div className="container mx-auto py-8 md:py-12 px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-heading font-bold text-xl text-primary">
            AIcademy
          </span>
          <p className="text-sm text-muted-foreground">
            Platform belajar Artificial Intelligence dari paper klasik hingga riset modern.
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} AIcademy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
