"use client";

import { useState, use } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { UploadCloud, Link, AlertCircle, CheckCircle2 } from "lucide-react";

export default function FinalProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  use(params);
  const [submissionStatus, setSubmissionStatus] = useState<"PENDING" | "IN_REVIEW" | "PASSED">("PENDING");

  const handleSumbit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus("IN_REVIEW");
    
    // Simulate AI auto-review delay
    setTimeout(() => {
      setSubmissionStatus("PASSED");
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-10">
        <div className="inline-flex items-center rounded-full border border-accent-gold/30 bg-accent-gold/10 px-3 py-1 text-sm font-medium text-accent-gold mb-4">
          Final Project
        </div>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
          Klasifikasi Gambar dengan CNN
        </h1>
        <p className="text-xl text-muted-foreground">
          Implementasikan arsitektur Convolutional Neural Network (CNN) menggunakan PyTorch untuk mengklasifikasikan dataset CIFAR-10.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card className="bg-card/30 border-border">
            <CardHeader>
              <CardTitle>Deskripsi Tugas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground text-sm">
              <p>Anda diminta untuk membangun model klasifikasi gambar yang dapat mengenali 10 kelas objek berbeda. Dataset yang digunakan adalah CIFAR-10.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Buat arsitektur CNN dengan minimal 2 Convolutional layer dan 1 Fully Connected layer.</li>
                <li>Gunakan fungsi aktivasi ReLU dan Max Pooling.</li>
                <li>Latih model minimal selama 10 epoch.</li>
                <li>Evaluasi model dan pastikan akurasi pada test set mencapai minimal 70%.</li>
              </ul>
              <p>Submission harus berupa link ke repository GitHub yang berisi source code (.py atau .ipynb) beserta instruksi cara menjalankan kode tersebut.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/30 border-border">
            <CardHeader>
              <CardTitle>Rubrik Penilaian</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-sm font-medium">Arsitektur Model (Sesuai spesifikasi)</span>
                  <Badge variant="outline">30%</Badge>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-sm font-medium">Pipeline Training & Evaluasi</span>
                  <Badge variant="outline">30%</Badge>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-sm font-medium">Akurasi Model (&gt;70%)</span>
                  <Badge variant="outline">20%</Badge>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-sm font-medium">Kerapihan Kode & Dokumentasi</span>
                  <Badge variant="outline">20%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className={`sticky top-24 border-border ${submissionStatus === 'IN_REVIEW' ? 'bg-accent-blue/5' : submissionStatus === 'PASSED' ? 'bg-accent-green/5 border-accent-green/50' : 'bg-card'}`}>
            <CardHeader>
              <CardTitle>Submission</CardTitle>
              {submissionStatus === "IN_REVIEW" && (
                <CardDescription className="text-accent-blue flex items-center gap-1 mt-2">
                  <AlertCircle className="h-4 w-4" /> AI sedang mereview kode Anda...
                </CardDescription>
              )}
              {submissionStatus === "PASSED" && (
                <CardDescription className="text-accent-green flex items-center gap-1 mt-2">
                  <CheckCircle2 className="h-4 w-4" /> Lulus! Review manual menyusul.
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {submissionStatus === "PENDING" ? (
                <form onSubmit={handleSumbit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="repoUrl">Link GitHub Repository</Label>
                    <div className="relative">
                      <Link className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="repoUrl" required placeholder="https://github.com/..." className="pl-9 bg-background/50 border-border" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Catatan Tambahan (Opsional)</Label>
                    <Textarea id="notes" placeholder="Tuliskan catatan untuk reviewer..." className="bg-background/50 border-border resize-none" rows={3} />
                  </div>
                  <Button type="submit" className="w-full bg-accent-gold text-primary-foreground hover:bg-accent-gold/90 mt-4">
                    <UploadCloud className="h-4 w-4 mr-2" /> Kumpulkan Project
                  </Button>
                </form>
              ) : submissionStatus === "PASSED" ? (
                <div className="space-y-4 text-center">
                  <div className="mx-auto w-16 h-16 bg-accent-green/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-accent-green">95</span>
                  </div>
                  <h3 className="font-semibold text-lg">Skor AI: 95/100</h3>
                  <p className="text-sm text-muted-foreground text-left bg-background/50 p-3 rounded-md border border-border">
                    <span className="font-semibold block mb-1">Feedback AI:</span>
                    Struktur kode sangat baik. Arsitektur CNN yang digunakan tepat dan efisien. Dokumentasi di README cukup jelas.
                  </p>
                  <Button variant="outline" className="w-full border-border">
                    Lihat Sertifikat
                  </Button>
                </div>
              ) : (
                <div className="py-8 flex flex-col items-center justify-center space-y-4">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent-blue border-t-transparent"></div>
                  <p className="text-sm text-muted-foreground">Menjalankan tes otomatis...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
