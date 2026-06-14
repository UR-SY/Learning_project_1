"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2 } from "lucide-react";

const initialCourses = [
  { id: "C001", title: "Machine Learning Dasar", level: "Beginner", modules: 6, status: "Published" },
  { id: "C002", title: "Deep Learning & CNN", level: "Intermediate", modules: 8, status: "Published" },
  { id: "C003", title: "Generative AI & LLM", level: "Advanced", modules: 10, status: "Draft" },
  { id: "C004", title: "Natural Language Processing", level: "Intermediate", modules: 7, status: "Published" },
  { id: "C005", title: "AI Ethics & Responsible AI", level: "Beginner", modules: 4, status: "Published" },
];

export default function AdminCoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCourses = initialCourses.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Manajemen Kursus</h1>
          <p className="text-muted-foreground mt-1">Kelola silabus, modul, dan kuis kursus AIcademy.</p>
        </div>
        <Button className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90">
          <Plus className="h-4 w-4 mr-2" /> Tambah Kursus Baru
        </Button>
      </div>

      <Card className="bg-card/50 border-border p-6">
        <div className="flex items-center mb-6 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari nama kursus..." 
            className="pl-9 bg-background/50 border-border"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-card">
              <TableRow className="border-border">
                <TableHead>ID</TableHead>
                <TableHead>Judul Kursus</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Modul</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.map((course) => (
                <TableRow key={course.id} className="border-border hover:bg-accent/10">
                  <TableCell className="font-mono text-xs">{course.id}</TableCell>
                  <TableCell className="font-medium">{course.title}</TableCell>
                  <TableCell>
                    <span className={`text-xs px-2 py-1 rounded ${
                      course.level === 'Beginner' ? 'bg-accent-green/10 text-accent-green' :
                      course.level === 'Intermediate' ? 'bg-accent-gold/10 text-accent-gold' :
                      'bg-accent-red/10 text-accent-red'
                    }`}>
                      {course.level}
                    </span>
                  </TableCell>
                  <TableCell>{course.modules}</TableCell>
                  <TableCell>
                    <Badge variant={course.status === 'Published' ? 'default' : 'outline'} className={course.status === 'Published' ? 'bg-accent-blue/20 text-accent-blue hover:bg-accent-blue/30' : ''}>
                      {course.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-accent-blue">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-accent-red">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredCourses.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    Tidak ada kursus yang ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
