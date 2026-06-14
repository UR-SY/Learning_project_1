import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, CheckCircle, Clock, PlayCircle, Code } from "lucide-react";

export default async function CourseDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // In real app, fetch course by slug
  const courseSlug = slug;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Course Header */}
      <div className="flex flex-col md:flex-row gap-8 mb-16">
        <div className="flex-1">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-gold/10 text-accent-gold mb-6">
            Intermediate
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 capitalize">
            {courseSlug.replace(/-/g, " ")}
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Belajar arsitektur Neural Network, Backpropagation, dan implementasi Computer Vision dengan PyTorch.
          </p>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-accent-blue" />
              <span>Estimasi: 3 Minggu</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-accent-green" />
              <span>8 Modul</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90 font-medium px-8" asChild>
              <Link href={`/courses/${courseSlug}/modules/m1`}>Mulai Belajar</Link>
            </Button>
          </div>
        </div>
        
        {/* Course Info Card */}
        <div className="w-full md:w-1/3">
          <Card className="bg-card border-border sticky top-24">
            <CardHeader>
              <CardTitle>Prasyarat</CardTitle>
              <CardDescription>Pastikan Anda sudah menguasai materi ini sebelum memulai.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-accent-green shrink-0 mt-0.5" />
                <span className="text-sm">Pemrograman Python Dasar</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-accent-green shrink-0 mt-0.5" />
                <span className="text-sm">Kalkulus & Aljabar Linear Dasar</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-accent-green shrink-0 mt-0.5" />
                <span className="text-sm">Machine Learning Fundamental</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Course Outline */}
      <div className="max-w-3xl">
        <h2 className="font-heading text-3xl font-bold mb-6">Outline Modul</h2>
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="m1" className="border-border">
            <AccordionTrigger className="hover:no-underline hover:text-accent-gold transition-colors">
              <div className="flex items-center gap-4 text-left">
                <span className="text-muted-foreground font-mono">01</span>
                <span>Pengantar Neural Network</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pl-10 pb-4">
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Konsep Perceptron dan Multi-Layer Perceptron (MLP)
                </li>
                <li className="flex items-center gap-2">
                  <PlayCircle className="h-4 w-4" /> Video: Arsitektur Neural Network
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="m2" className="border-border">
            <AccordionTrigger className="hover:no-underline hover:text-accent-gold transition-colors">
              <div className="flex items-center gap-4 text-left">
                <span className="text-muted-foreground font-mono">02</span>
                <span>Forward & Backward Propagation</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pl-10 pb-4">
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Kalkulus pada Backpropagation
                </li>
                <li className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Fungsi Aktivasi dan Loss Function
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="m3" className="border-border">
            <AccordionTrigger className="hover:no-underline hover:text-accent-gold transition-colors">
              <div className="flex items-center gap-4 text-left">
                <span className="text-muted-foreground font-mono">03</span>
                <span>Convolutional Neural Networks (CNN)</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pl-10 pb-4">
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" /> Operasi Konvolusi & Pooling
                </li>
                <li className="flex items-center gap-2">
                  <PlayCircle className="h-4 w-4" /> Video: Visualisasi CNN
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="final" className="border-border">
            <AccordionTrigger className="hover:no-underline hover:text-accent-green transition-colors">
              <div className="flex items-center gap-4 text-left text-accent-green">
                <Code className="h-5 w-5" />
                <span>Final Project</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pl-10 pb-4">
              Membangun model klasifikasi gambar (Image Classification) menggunakan PyTorch dan mengevaluasi akurasinya.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
