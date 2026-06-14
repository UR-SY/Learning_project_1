import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, BrainCircuit, Code, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 lg:py-48 flex flex-col items-center text-center px-4">
        <div className="inline-flex items-center rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-sm font-medium text-accent-gold mb-8">
          <span className="flex h-2 w-2 rounded-full bg-accent-gold mr-2"></span>
          Platform Belajar AI Generasi Baru
        </div>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6">
          Kuasai <span className="text-accent-gold text-glow">Artificial Intelligence</span> dari Riset hingga Produksi
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mb-10">
          Kurikulum terstruktur berbasis jurnal akademik dan praktik industri. Belajar Machine Learning, Deep Learning, dan NLP secara mendalam.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90 font-medium px-8" asChild>
            <Link href="/courses">Mulai Belajar Sekarang</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:bg-accent/50 px-8" asChild>
            <Link href="#features">Pelajari Kurikulum</Link>
          </Button>
        </div>
      </section>

      {/* Features / Stats */}
      <section id="features" className="w-full py-16 md:py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-background/50 border-border">
              <CardHeader className="pb-2">
                <BookOpen className="h-6 w-6 text-accent-blue mb-2" />
                <CardTitle>Modul Terstruktur</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Dari fundamental hingga advanced, disusun secara sistematis agar mudah dipahami.</CardDescription>
              </CardContent>
            </Card>
            
            <Card className="bg-background/50 border-border">
              <CardHeader className="pb-2">
                <BrainCircuit className="h-6 w-6 text-accent-gold mb-2" />
                <CardTitle>Intisari Jurnal</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Pahami konsep dari paper akademik klasik maupun riset terbaru yang telah diringkas.</CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-background/50 border-border">
              <CardHeader className="pb-2">
                <Code className="h-6 w-6 text-accent-green mb-2" />
                <CardTitle>Final Project</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Kerjakan studi kasus nyata dan dapatkan review otomatis menggunakan AI.</CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-background/50 border-border">
              <CardHeader className="pb-2">
                <Users className="h-6 w-6 text-accent-red mb-2" />
                <CardTitle>Sertifikasi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Dapatkan sertifikat kelulusan yang dapat diverifikasi dan dibagikan.</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Learning Paths Preview */}
      <section className="w-full py-24 px-4 container mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">Jalur Belajar Populer</h2>
          <p className="text-muted-foreground max-w-2xl">Mulai perjalanan karir AI Anda dari tahap manapun. Kurikulum kami dirancang untuk semua level.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Dummy Path 1 */}
          <Link href="/courses/ml-fundamental" className="group block h-full">
            <Card className="h-full bg-card transition-all hover:border-accent-gold/50 hover:shadow-md hover:shadow-accent-gold/5">
              <CardHeader>
                <div className="inline-block px-3 py-1 rounded-full bg-accent-green/10 text-accent-green text-xs font-medium w-fit mb-4">Beginner</div>
                <CardTitle className="group-hover:text-accent-gold transition-colors">Machine Learning Dasar</CardTitle>
                <CardDescription>Pahami algoritma dasar seperti Regresi, Klasifikasi, dan Clustering sebelum masuk ke Deep Learning.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>6 Modul</span>
                  <span>Estimasi: 2 Minggu</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Dummy Path 2 */}
          <Link href="/courses/deep-learning" className="group block h-full">
            <Card className="h-full bg-card transition-all hover:border-accent-gold/50 hover:shadow-md hover:shadow-accent-gold/5">
              <CardHeader>
                <div className="inline-block px-3 py-1 rounded-full bg-accent-gold/10 text-accent-gold text-xs font-medium w-fit mb-4">Intermediate</div>
                <CardTitle className="group-hover:text-accent-gold transition-colors">Deep Learning & CNN</CardTitle>
                <CardDescription>Belajar arsitektur Neural Network, Backpropagation, dan implementasi Computer Vision.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>8 Modul</span>
                  <span>Estimasi: 3 Minggu</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Dummy Path 3 */}
          <Link href="/courses/generative-ai" className="group block h-full">
            <Card className="h-full bg-card transition-all hover:border-accent-gold/50 hover:shadow-md hover:shadow-accent-gold/5">
              <CardHeader>
                <div className="inline-block px-3 py-1 rounded-full bg-accent-red/10 text-accent-red text-xs font-medium w-fit mb-4">Advanced</div>
                <CardTitle className="group-hover:text-accent-gold transition-colors">Generative AI & LLM</CardTitle>
                <CardDescription>Kuasai arsitektur Transformer, teknik Fine-tuning, RAG, dan Prompt Engineering.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>10 Modul</span>
                  <span>Estimasi: 4 Minggu</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses">Lihat Semua Katalog</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
