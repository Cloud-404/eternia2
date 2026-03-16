"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { QrCode, ArrowLeft, AlertTriangle } from "lucide-react";

export default function ScanPage() {
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    // Simulate QR scan on web; real scan handled natively on mobile
    setTimeout(() => {
      setIsScanning(false);
      router.push("/activate");
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      {/* Back button */}
      <Button
        variant="outline"
        className="absolute top-4 left-4 bg-white text-black border-neo neo-shadow-sm"
        onClick={() => router.push("/")}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {/* Logo */}
      <div className="mb-8 text-center px-6 py-4 bg-white border-neo neo-shadow inline-block">
        <h1 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tighter">
          Eternia
        </h1>
        <p className="text-foreground mt-2 font-bold text-sm md:text-base border-t-2 border-black pt-2">
          Verify your identity
        </p>
      </div>

      <Card className="w-full max-w-md bg-white">
        <CardHeader className="text-center pb-4 border-b-2 border-black">
          <CardTitle className="text-3xl font-black uppercase text-foreground">Scan Now</CardTitle>
          <CardDescription className="text-foreground font-semibold mt-2">
            Point your camera at the QR code provided by your institution
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* QR Scanner Window */}
          <div className="aspect-square rounded-none border-neo flex items-center justify-center bg-secondary relative overflow-hidden neo-shadow-sm">
            {isScanning ? (
              <div className="text-center space-y-4">
                {/* Scanning animation */}
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 border-4 border-black" />
                  <div className="absolute top-0 left-0 right-0 h-2 bg-primary animate-bounce border-y-2 border-black" />
                </div>
                <p className="text-black font-black uppercase bg-white border-neo px-4 py-1 mt-4 inline-block">Scanning...</p>
              </div>
            ) : (
              <div className="text-center space-y-4 p-8">
                <QrCode className="w-24 h-24 text-black mx-auto" />
                <p className="text-black font-bold bg-white border-neo px-4 py-1 inline-block">
                  QR Scanning Window
                </p>
              </div>
            )}
          </div>

          <Button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full h-12 text-lg font-black uppercase bg-primary text-white border-neo neo-shadow hover:-translate-y-1 hover:neo-shadow-sm transition-all"
          >
            {isScanning ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-4 border-black border-t-white rounded-full animate-spin" />
                Scanning...
              </span>
            ) : (
              "Scan Now"
            )}
          </Button>

          {/* Disclaimer */}
          <div className="bg-white border-neo neo-shadow-sm p-4">
            <div className="flex items-start gap-3">
              <div className="bg-secondary border-neo p-1 shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5 text-black" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-black uppercase text-foreground">
                  Disclaimer
                </p>
                <p className="text-xs font-bold text-foreground leading-relaxed border-t-2 border-black pt-2">
                  By scanning this QR code, you confirm that you are a
                  registered student of the partnering institution. Your
                  identity will remain anonymous within the Eternia platform.
                  The QR code is used solely for verification purposes and does
                  not store any personal information.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
