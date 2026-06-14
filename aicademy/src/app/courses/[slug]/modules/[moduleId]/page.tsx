"use client";

import React, { use } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ReactPlayer from "react-player";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, FileText, MessageSquare, PlayCircle, Link as LinkIcon, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

const dummyMarkdown = `
# Pengantar Neural Network

Neural Network (Jaringan Saraf Tiruan) adalah fondasi dari Deep Learning. Model komputasi ini terinspirasi dari jaringan saraf biologis yang menyusun otak hewan dan manusia.

## Perceptron
Perceptron adalah bentuk paling sederhana dari Neural Network, dikembangkan oleh Frank Rosenblatt pada tahun 1957. Perceptron mengambil beberapa input biner, dan menghasilkan satu output biner.

\`\`\`python
def step_function(x):
    return 1 if x >= 0 else 0

def perceptron(weights, inputs, bias):
    # Dot product of weights and inputs + bias
    z = sum(w * x for w, x in zip(weights, inputs)) + bias
    return step_function(z)
\`\`\`

## Multi-Layer Perceptron (MLP)
Untuk memecahkan masalah non-linear (seperti XOR), kita perlu menyusun beberapa neuron dalam beberapa layer. Ini disebut Multi-Layer Perceptron (MLP).

> **Penting**: MLP selalu terdiri dari minimal 3 layer: Input Layer, Hidden Layer, dan Output Layer.

### Referensi Utama
Konsep ini dibahas mendalam dalam paper seminal oleh Rumelhart, Hinton, dan Williams (1986) mengenai Backpropagation.
`;

export default function ModulePage({ params }: { params: Promise<{ slug: string; moduleId: string }> }) {
  const { slug } = use(params);

  return (
    <div className="flex flex-col h-full bg-background relative">
      <div className="flex-1 overflow-y-auto px-6 lg:px-12 py-8 max-w-[1000px] mx-auto w-full">
        <div className="mb-8">
          <div className="inline-flex items-center rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-sm font-medium text-accent-gold mb-4">
            Modul 1
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Pengantar Neural Network
          </h1>
        </div>

        <Tabs defaultValue="materi" className="w-full">
          <TabsList className="mb-8 p-1 bg-card/50 border border-border">
            <TabsTrigger value="materi" className="data-[state=active]:bg-accent-gold data-[state=active]:text-primary-foreground">
              <FileText className="h-4 w-4 mr-2" /> Materi
            </TabsTrigger>
            <TabsTrigger value="video" className="data-[state=active]:bg-accent-blue data-[state=active]:text-primary-foreground">
              <PlayCircle className="h-4 w-4 mr-2" /> Video
            </TabsTrigger>
            <TabsTrigger value="sumber" className="data-[state=active]:bg-accent-green data-[state=active]:text-primary-foreground">
              <BookOpen className="h-4 w-4 mr-2" /> Sumber Bacaan
            </TabsTrigger>
            <TabsTrigger value="diskusi" className="data-[state=active]:bg-accent-red data-[state=active]:text-primary-foreground">
              <MessageSquare className="h-4 w-4 mr-2" /> Diskusi
            </TabsTrigger>
          </TabsList>

          <TabsContent value="materi" className="focus-visible:outline-none">
            <Card className="bg-card/30 border-border">
              <CardContent className="p-6 md:p-8">
                <div className="prose prose-invert prose-slate max-w-none prose-headings:font-heading prose-a:text-accent-blue hover:prose-a:text-accent-blue/80 prose-pre:bg-code-bg prose-pre:border prose-pre:border-border">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {dummyMarkdown}
                  </ReactMarkdown>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="video" className="focus-visible:outline-none">
            <Card className="bg-card/30 border-border overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video w-full">
                  {(() => {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const Player = ReactPlayer as any;
                    return (
                      <Player 
                        url="https://www.youtube.com/watch?v=aircAruvnKk" 
                        width="100%" 
                        height="100%"
                        controls
                        light={true}
                      />
                    );
                  })()}
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold mb-2">But what is a neural network? | Chapter 1, Deep learning</h3>
                  <p className="text-muted-foreground text-sm">Oleh: 3Blue1Brown</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <h4 className="font-semibold text-sm">Timestamp Penting:</h4>
                    <button className="text-left text-sm text-accent-blue hover:underline">01:20 - Struktur dasar Neuron</button>
                    <button className="text-left text-sm text-accent-blue hover:underline">04:15 - Bagaimana informasi mengalir (Forward pass)</button>
                    <button className="text-left text-sm text-accent-blue hover:underline">08:40 - Matematika di balik Aktivasi</button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sumber" className="focus-visible:outline-none">
             <div className="flex flex-col gap-4">
               <Card className="bg-card/50 border-border hover:border-accent-green/50 transition-colors">
                 <CardContent className="p-6 flex flex-col gap-2">
                   <div className="flex justify-between items-start">
                     <h3 className="font-heading text-lg font-bold text-foreground">Learning representations by back-propagating errors</h3>
                     <span className="text-xs bg-accent-green/20 text-accent-green px-2 py-1 rounded">Jurnal</span>
                   </div>
                   <p className="text-sm text-muted-foreground">Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986)</p>
                   <p className="text-sm">Paper klasik yang memperkenalkan metode backpropagation secara luas.</p>
                   <a href="#" className="inline-flex items-center text-sm text-accent-blue hover:underline mt-2">
                     <LinkIcon className="h-3 w-3 mr-1" /> Baca di Nature (DOI)
                   </a>
                 </CardContent>
               </Card>
             </div>
          </TabsContent>

          <TabsContent value="diskusi" className="focus-visible:outline-none">
            <Card className="bg-card/30 border-border min-h-[300px] flex items-center justify-center">
              <CardContent className="p-6 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Ruang Diskusi</h3>
                <p className="text-muted-foreground mb-4">Tanyakan materi yang kurang jelas atau diskusikan dengan sesama pembelajar.</p>
                <Button variant="outline" className="border-border">Mulai Diskusi Baru</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Navigation Footer */}
        <div className="mt-12 pt-6 border-t border-border flex justify-between items-center pb-8">
          <Button variant="ghost" className="text-muted-foreground" disabled>
            <ArrowLeft className="h-4 w-4 mr-2" /> Sebelumnya
          </Button>
          
          <Button className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90" asChild>
            <Link href={`/courses/${slug}/modules/m2/quiz`}>
              Lanjut ke Kuis <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
