"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Award, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: 'Jan', users: 400 },
  { name: 'Feb', users: 300 },
  { name: 'Mar', users: 550 },
  { name: 'Apr', users: 800 },
  { name: 'Mei', users: 1200 },
  { name: 'Jun', users: 1500 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Dashboard Statistik</h1>
        <p className="text-muted-foreground mt-1">Ringkasan performa platform AIcademy Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pengguna</CardTitle>
            <Users className="h-4 w-4 text-accent-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,750</div>
            <p className="text-xs text-accent-green flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" /> +12% dari bulan lalu
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Kursus Aktif</CardTitle>
            <BookOpen className="h-4 w-4 text-accent-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-1">
              3 draf baru
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sertifikat Diterbitkan</CardTitle>
            <Award className="h-4 w-4 text-accent-green" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,205</div>
            <p className="text-xs text-accent-green flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" /> +24% dari bulan lalu
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tingkat Kelulusan</CardTitle>
            <TrendingUp className="h-4 w-4 text-accent-red" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Rata-rata semua kursus
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card/30 border-border">
          <CardHeader>
            <CardTitle>Pertumbuhan Pengguna</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip 
                    cursor={{fill: 'rgba(255, 255, 255, 0.05)'}} 
                    contentStyle={{backgroundColor: '#1A1A1D', borderColor: '#333', borderRadius: '8px'}}
                  />
                  <Bar dataKey="users" fill="#C9A227" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/30 border-border">
          <CardHeader>
            <CardTitle>Final Project Membutuhkan Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="font-medium">Machine Learning Dasar</p>
                  <p className="text-sm text-muted-foreground">Oleh: Jane Smith</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold text-accent-green mb-1">Skor AI: 95</span>
                  <span className="text-xs bg-accent-blue/20 text-accent-blue px-2 py-1 rounded">Butuh Manual Review</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="font-medium">Deep Learning & CNN</p>
                  <p className="text-sm text-muted-foreground">Oleh: Alex Turner</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold text-accent-red mb-1">Skor AI: 65</span>
                  <span className="text-xs bg-accent-blue/20 text-accent-blue px-2 py-1 rounded">Butuh Manual Review</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
