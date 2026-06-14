import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Search, Filter, BookOpen, Clock, Star } from "lucide-react";

// Dummy Data
const COURSES = [
  {
    id: "ml-fundamental",
    title: "Machine Learning Dasar",
    description: "Pahami algoritma dasar seperti Regresi, Klasifikasi, dan Clustering.",
    level: "Beginner",
    levelColor: "text-accent-green",
    levelBg: "bg-accent-green/10",
    modules: 6,
    duration: "2 Minggu",
    rating: 4.8,
  },
  {
    id: "deep-learning",
    title: "Deep Learning & CNN",
    description: "Belajar arsitektur Neural Network, Backpropagation, dan Computer Vision.",
    level: "Intermediate",
    levelColor: "text-accent-gold",
    levelBg: "bg-accent-gold/10",
    modules: 8,
    duration: "3 Minggu",
    rating: 4.9,
  },
  {
    id: "generative-ai",
    title: "Generative AI & LLM",
    description: "Kuasai arsitektur Transformer, teknik Fine-tuning, RAG, dan Prompt Engineering.",
    level: "Advanced",
    levelColor: "text-accent-red",
    levelBg: "bg-accent-red/10",
    modules: 10,
    duration: "4 Minggu",
    rating: 5.0,
  },
  {
    id: "nlp-basics",
    title: "Natural Language Processing",
    description: "Pemrosesan teks dasar, tokenisasi, word embedding, hingga RNN/LSTM.",
    level: "Intermediate",
    levelColor: "text-accent-gold",
    levelBg: "bg-accent-gold/10",
    modules: 7,
    duration: "3 Minggu",
    rating: 4.7,
  },
  {
    id: "ai-ethics",
    title: "AI Ethics & Responsible AI",
    description: "Pelajari isu bias, fairness, AI safety, dan alignment dalam pengembangan AI.",
    level: "Beginner",
    levelColor: "text-accent-green",
    levelBg: "bg-accent-green/10",
    modules: 4,
    duration: "1 Minggu",
    rating: 4.6,
  }
];

export default function CoursesCatalog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-2 mb-10">
        <h1 className="font-heading text-4xl font-bold">Katalog Kursus</h1>
        <p className="text-muted-foreground text-lg">Pilih jalur belajar sesuai dengan minat dan tingkat keahlian Anda.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Cari kursus, topik, atau skill..." 
            className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-gold/50"
          />
        </div>
        <Button variant="outline" className="h-12 px-6 border-border flex items-center gap-2">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {COURSES.map((course) => (
          <Card key={course.id} className="flex flex-col bg-card border-border hover:border-accent-gold/50 transition-colors">
            <CardHeader>
              <div className="flex justify-between items-start mb-4">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${course.levelBg} ${course.levelColor}`}>
                  {course.level}
                </div>
                <div className="flex items-center text-sm font-medium text-accent-gold">
                  <Star className="h-4 w-4 fill-accent-gold mr-1" />
                  {course.rating}
                </div>
              </div>
              <CardTitle className="text-xl">{course.title}</CardTitle>
              <CardDescription className="text-sm mt-2">{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.modules} Modul</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-4 border-t border-border">
              <Button className="w-full bg-accent-gold text-primary-foreground hover:bg-accent-gold/90" asChild>
                <Link href={`/courses/${course.id}`}>Lihat Detail</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
