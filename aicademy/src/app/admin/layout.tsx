import Link from "next/link";
import { LayoutDashboard, BookOpen, Users, Settings, LogOut } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-background">
      {/* Admin Sidebar */}
      <aside className="w-64 border-r border-border bg-card/30 flex flex-col hidden md:flex shrink-0">
        <div className="p-6 border-b border-border">
          <span className="font-heading font-bold text-xl text-accent-gold">Admin Panel</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent/50 text-foreground transition-colors">
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </Link>
          <Link href="/admin/courses" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent/50 text-muted-foreground transition-colors">
            <BookOpen className="h-5 w-5" />
            <span>Manajemen Kursus</span>
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent/50 text-muted-foreground transition-colors">
            <Users className="h-5 w-5" />
            <span>Pengguna</span>
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent/50 text-muted-foreground transition-colors">
            <Settings className="h-5 w-5" />
            <span>Pengaturan</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-border">
          <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent-red/20 text-accent-red transition-colors">
            <LogOut className="h-5 w-5" />
            <span>Kembali ke App</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0">
        {children}
      </main>
    </div>
  );
}
