"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
      <Link href="/" className="flex items-center space-x-2 mb-8">
        <BookOpen className="h-8 w-8 text-primary" />
        <span className="font-heading font-bold text-3xl inline-block">AIcademy</span>
      </Link>
      
      <Card className="w-full max-w-md bg-card/50 border-border">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold font-heading">Buat Akun Baru</CardTitle>
          <CardDescription>
            Bergabung dengan ribuan pembelajar AI lainnya
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Lengkap</Label>
            <Input id="name" type="text" placeholder="John Doe" className="bg-background/50 border-border focus-visible:ring-accent-gold" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" className="bg-background/50 border-border focus-visible:ring-accent-gold" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" className="bg-background/50 border-border focus-visible:ring-accent-gold" />
          </div>
          <Button className="w-full bg-accent-gold text-primary-foreground hover:bg-accent-gold/90 mt-4">
            Daftar
          </Button>
          
          <div className="relative mt-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                Atau daftar dengan
              </span>
            </div>
          </div>
          
          <Button variant="outline" className="w-full border-border hover:bg-accent/50 mt-4">
            Google
          </Button>
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          <p className="text-muted-foreground">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-accent-blue hover:underline font-medium">
              Masuk
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
