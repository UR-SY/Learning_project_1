"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, LayoutDashboard, Award, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex items-center gap-4 mb-10 border-b border-border pb-6">
        <div className="h-16 w-16 bg-accent/20 rounded-full flex items-center justify-center">
          <GraduationCap className="h-8 w-8 text-accent-gold" />
        </div>
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Halo, John Doe!</h1>
          <p className="text-muted-foreground">Selamat datang di Dashboard AIcademy Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Progress Belajar */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-accent-blue" /> Sedang Dipelajari
          </h2>
          
          <Card className="bg-card/30 border-border hover:border-accent-gold/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-medium bg-accent-gold/10 text-accent-gold px-2 py-1 rounded-full mb-2 inline-block">Intermediate</span>
                      <h3 className="font-bold text-xl">Deep Learning & CNN</h3>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">3 / 8 Modul</span>
                  </div>
                  <Progress value={37.5} className="h-2 mb-2 bg-accent/20" indicatorColor="bg-accent-gold" />
                  <p className="text-sm text-muted-foreground">Terakhir dipelajari: Modul 3 - Fungsi Aktivasi</p>
                </div>
                <Button className="w-full md:w-auto bg-accent-gold text-primary-foreground hover:bg-accent-gold/90 shrink-0" asChild>
                  <Link href="/courses/deep-learning/modules/m3">Lanjutkan Belajar</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/30 border-border hover:border-accent-green/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-medium bg-accent-green/10 text-accent-green px-2 py-1 rounded-full mb-2 inline-block">Beginner</span>
                      <h3 className="font-bold text-xl">Machine Learning Dasar</h3>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">6 / 6 Modul</span>
                  </div>
                  <Progress value={100} className="h-2 mb-2 bg-accent/20" indicatorColor="bg-accent-green" />
                  <p className="text-sm text-accent-green flex items-center gap-1">
                    <Award className="h-4 w-4" /> Selesai! Final Project sedang direview.
                  </p>
                </div>
                <Button variant="outline" className="w-full md:w-auto border-border shrink-0" asChild>
                  <Link href="/courses/machine-learning-dasar/final-project">Lihat Status</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sertifikat Sidebar */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
            <Award className="h-6 w-6 text-accent-gold" /> Sertifikat Saya
          </h2>
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 flex flex-col items-center justify-center text-center min-h-[250px] gap-4">
              <div className="h-16 w-16 bg-accent-gold/20 rounded-full flex items-center justify-center">
                <Award className="h-8 w-8 text-accent-gold" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">AI Ethics & Responsible AI</h3>
                <p className="text-sm text-muted-foreground mb-4">Diterbitkan: 12 Jun 2026</p>
                <Button variant="outline" className="w-full border-accent-gold text-accent-gold hover:bg-accent-gold/10" asChild>
                  <Link href="/verify/CERT-123456">Lihat Sertifikat</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Riwayat Submission */}
      <div className="space-y-6">
        <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
          <Clock className="h-6 w-6 text-accent-blue" /> Riwayat Submission Project
        </h2>
        <Card className="bg-card/30 border-border overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-card/50">
                <TableRow className="border-border">
                  <TableHead>Nama Kursus</TableHead>
                  <TableHead>Tanggal Submit</TableHead>
                  <TableHead>Skor AI</TableHead>
                  <TableHead>Status Manual</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="border-border">
                  <TableCell className="font-medium">Machine Learning Dasar</TableCell>
                  <TableCell>14 Jun 2026</TableCell>
                  <TableCell>95/100</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-accent-blue/10 text-accent-blue border-accent-blue/20">In Review</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/courses/machine-learning-dasar/final-project">Detail</Link>
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow className="border-border">
                  <TableCell className="font-medium">AI Ethics & Responsible AI</TableCell>
                  <TableCell>12 Jun 2026</TableCell>
                  <TableCell>100/100</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-accent-green/10 text-accent-green border-accent-green/20">Passed</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/courses/ai-ethics/final-project">Detail</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}
