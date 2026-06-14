"use client";

import { useState, use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, ArrowRight, BookOpen } from "lucide-react";

export default function QuizPage({ params }: { params: Promise<{ slug: string; moduleId: string }> }) {
  const { slug, moduleId } = use(params);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Dummy questions
  const questions = [
    {
      id: 1,
      text: "Apa nama komponen dasar dalam Neural Network yang mensimulasikan sel saraf biologis?",
      options: [
        { id: "a", text: "Synapse" },
        { id: "b", text: "Perceptron" },
        { id: "c", text: "Transformer" },
        { id: "d", text: "Dendrite" }
      ],
      correctAnswer: "b",
      explanation: "Perceptron adalah representasi matematis paling sederhana dari sebuah neuron."
    },
    {
      id: 2,
      text: "Berapa jumlah layer minimum yang dimiliki oleh sebuah Multi-Layer Perceptron (MLP)?",
      options: [
        { id: "a", text: "1 Layer" },
        { id: "b", text: "2 Layer" },
        { id: "c", text: "3 Layer" },
        { id: "d", text: "4 Layer" }
      ],
      correctAnswer: "c",
      explanation: "MLP memiliki minimal 3 layer: Input Layer, Hidden Layer (minimal 1), dan Output Layer."
    }
  ];

  const handleSelect = (value: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) score++;
    });
    return Math.round((score / questions.length) * 100);
  };

  if (isSubmitted) {
    const score = calculateScore();
    const passed = score >= 70;

    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-card/50 border-border text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
              <CheckCircle2 className={`h-8 w-8 ${passed ? 'text-accent-green' : 'text-accent-red'}`} />
            </div>
            <CardTitle className="text-3xl font-heading">{passed ? 'Lulus!' : 'Belum Lulus'}</CardTitle>
            <CardDescription>
              Skor akhir Anda untuk Kuis Modul {moduleId.replace('m', '')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-6xl font-bold font-heading mb-2 text-foreground">{score}</div>
            <p className="text-muted-foreground">Minimal kelulusan: 70</p>
          </CardContent>
          <CardFooter className="flex justify-center gap-4 mt-6">
            {!passed && (
              <Button variant="outline" className="border-border hover:bg-accent/50" onClick={() => { setIsSubmitted(false); setSelectedAnswers({}); setCurrentQuestion(0); }}>
                Coba Lagi
              </Button>
            )}
            {passed && (
              <Button className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90" asChild>
                <Link href={`/courses/${slug}/final-project`}>Lanjut Final Project</Link>
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-muted-foreground">
          <BookOpen className="h-5 w-5" />
          <span className="font-medium">Kuis Modul {moduleId.replace('m', '')}</span>
        </div>
        <div className="text-sm font-medium text-muted-foreground">
          Soal {currentQuestion + 1} dari {questions.length}
        </div>
      </div>

      <div className="mb-8 w-full bg-accent/20 rounded-full h-2">
        <div 
          className="bg-accent-gold h-2 rounded-full transition-all duration-300" 
          style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
        ></div>
      </div>

      <Card className="bg-card/50 border-border">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{q.text}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup 
            value={selectedAnswers[currentQuestion] || ""} 
            onValueChange={handleSelect}
            className="flex flex-col gap-4"
          >
            {q.options.map((opt) => (
              <div key={opt.id} className="flex items-center space-x-3 border border-border p-4 rounded-lg hover:bg-accent/30 transition-colors">
                <RadioGroupItem value={opt.id} id={opt.id} />
                <Label htmlFor={opt.id} className="flex-1 cursor-pointer font-normal text-base">{opt.text}</Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between border-t border-border pt-6">
          <Button 
            variant="ghost" 
            disabled={currentQuestion === 0}
            onClick={() => setCurrentQuestion(prev => prev - 1)}
          >
            Kembali
          </Button>
          <Button 
            className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90"
            disabled={!selectedAnswers[currentQuestion]}
            onClick={handleNext}
          >
            {currentQuestion === questions.length - 1 ? 'Selesai & Kumpulkan' : 'Selanjutnya'} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
