import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";

export default async function ModuleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const courseName = slug ? slug.replace(/-/g, " ") : "Course";
  
  // Dummy data for sidebar
  const modules = [
    { id: "m1", title: "Pengantar Neural Network", type: "theory", completed: true },
    { id: "m2", title: "Arsitektur Multi-Layer Perceptron", type: "theory", completed: false },
    { id: "m3", title: "Fungsi Aktivasi", type: "theory", completed: false },
    { id: "m4", title: "Loss Function & Optimizers", type: "theory", completed: false },
    { id: "m5", title: "Backpropagation Math", type: "theory", completed: false },
    { id: "final", title: "Final Project: Image Classifier", type: "project", completed: false },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 border-r border-border bg-card/30 sticky top-16 h-[calc(100vh-4rem)] shrink-0">
        <div className="p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-lg line-clamp-1 capitalize">{courseName}</h2>
          <div className="mt-2 w-full bg-accent/20 rounded-full h-2">
            <div className="bg-accent-gold h-2 rounded-full" style={{ width: "16%" }}></div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">1 dari 6 selesai (16%)</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          {modules.map((m, index) => (
            <Link 
              key={m.id} 
              href={`/courses/${slug}/modules/${m.id}`}
              className={`flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors ${m.id === 'm1' ? 'bg-accent/50 border border-border' : ''}`}
            >
              {m.completed ? (
                <CheckCircle2 className="h-5 w-5 text-accent-green shrink-0 mt-0.5" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              )}
              <div className="flex flex-col">
                <span className="text-xs font-mono text-muted-foreground mb-1">Modul {index + 1}</span>
                <span className={`text-sm font-medium ${m.id === 'm1' ? 'text-accent-gold' : 'text-foreground'}`}>{m.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  );
}
