"use client";

import { use } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, CheckCircle2, Download, Share2 } from "lucide-react";

export default function CertificateVerificationPage({ params }: { params: Promise<{ certId: string }> }) {
  const { certId } = use(params);

  // Mock certificate data
  const certificateData = {
    id: certId,
    studentName: "John Doe",
    courseName: "AI Ethics & Responsible AI",
    issueDate: "12 Juni 2026",
    issuer: "AIcademy",
    skills: ["AI Fairness", "Bias Mitigation", "AI Safety", "Ethics Policy"],
    isValid: certId === "CERT-123456" || certId.startsWith("CERT-") // Dummy validation
  };

  const downloadPdf = async () => {
    try {
      // Dynamic import to avoid SSR issues with jsPDF
      const { jsPDF } = await import("jspdf");
      const html2canvas = (await import("html2canvas")).default;
      
      const element = document.getElementById("certificate-element");
      if (!element) return;
      
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Certificate_${certId}.pdf`);
    } catch (error) {
      console.error("Gagal mendownload PDF", error);
    }
  };

  if (!certificateData.isValid) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-card border-accent-red/50 text-center">
          <CardHeader>
            <CardTitle className="text-2xl text-accent-red">Sertifikat Tidak Valid</CardTitle>
            <CardDescription>Sertifikat dengan ID {certId} tidak ditemukan dalam sistem kami.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold flex items-center gap-3">
            Verifikasi Sertifikat <CheckCircle2 className="h-6 w-6 text-accent-green" />
          </h1>
          <p className="text-muted-foreground mt-2">Sertifikat ini sah dan diterbitkan secara resmi oleh AIcademy.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border hover:bg-accent/50">
            <Share2 className="h-4 w-4 mr-2" /> Bagikan
          </Button>
          <Button onClick={downloadPdf} className="bg-accent-gold text-primary-foreground hover:bg-accent-gold/90">
            <Download className="h-4 w-4 mr-2" /> Unduh PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Certificate Display Area (Hidden on small screens for PDF generation) */}
        <div className="lg:col-span-2 overflow-x-auto pb-4">
          <div 
            id="certificate-element" 
            className="w-[800px] h-[565px] bg-[#1A1A1D] border-8 border-accent-gold/20 p-12 relative flex flex-col items-center text-center mx-auto"
            style={{ backgroundImage: 'radial-gradient(circle at center, #232327 0%, #1A1A1D 100%)' }}
          >
            {/* Corner ornaments */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-accent-gold"></div>
            <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-accent-gold"></div>
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-accent-gold"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-accent-gold"></div>

            <div className="mb-8 flex flex-col items-center mt-4">
              <Award className="h-16 w-16 text-accent-gold mb-2" />
              <h2 className="font-heading text-3xl font-bold tracking-widest text-accent-gold uppercase">Sertifikat Kelulusan</h2>
            </div>

            <p className="text-lg text-muted-foreground mb-4 font-serif italic">Diberikan kepada</p>
            <h1 className="text-5xl font-heading font-bold text-foreground mb-8 capitalize">{certificateData.studentName}</h1>
            
            <p className="text-lg text-muted-foreground mb-4 font-serif italic">Karena telah berhasil menyelesaikan program</p>
            <h3 className="text-3xl font-heading font-bold text-accent-blue mb-12">{certificateData.courseName}</h3>

            <div className="flex justify-between w-full px-12 mt-auto border-t border-border pt-6">
              <div className="text-left">
                <p className="text-sm text-muted-foreground">Tanggal Diterbitkan</p>
                <p className="font-bold font-mono">{certificateData.issueDate}</p>
              </div>
              <div className="text-center">
                <p className="font-heading font-bold text-xl text-accent-gold mb-1">AIcademy</p>
                <p className="text-xs text-muted-foreground">ID: {certificateData.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Instruktur Utama</p>
                <p className="font-bold">Dr. AI Sensei</p>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Metadata */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-lg">Informasi Penerima</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Nama</p>
                <p className="font-medium">{certificateData.studentName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Kursus</p>
                <p className="font-medium">{certificateData.courseName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ID Sertifikat</p>
                <p className="font-mono text-sm bg-accent/20 px-2 py-1 rounded inline-block mt-1">{certificateData.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tanggal Lulus</p>
                <p className="font-medium">{certificateData.issueDate}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="text-lg">Skill yang Diperoleh</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {certificateData.skills.map(skill => (
                  <span key={skill} className="text-xs font-medium bg-accent-blue/10 text-accent-blue px-2 py-1 rounded border border-accent-blue/20">
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
