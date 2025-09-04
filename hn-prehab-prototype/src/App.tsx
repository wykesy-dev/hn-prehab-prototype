import React, { useState } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Badge, DestructiveBadge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";
import { Calendar, Dumbbell, Tooth, Stethoscope, Apple } from "lucide-react";

// Utility for creating calendar event links (Google Calendar)
function buildCalendarLink({ title, details, location, start, end }: { title: string; details?: string; location?: string; start: Date; end: Date; }) {
  const fmt = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    details: details || "",
    location: location || "",
    dates: `${fmt(start)}/${fmt(end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Helpers for downloadable .ics files
function fmtICS(d: Date) { return d.toISOString().replace(/[-:]|\.\d{3}/g, ""); }
function buildICS({ title, details, location, start, end }: { title: string; details?: string; location?: string; start: Date; end: Date; }) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Head & Neck Prehab//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@hn-prehab.local`,
    `DTSTAMP:${fmtICS(new Date())}`,
    `DTSTART:${fmtICS(start)}`,
    `DTEND:${fmtICS(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${(details||"").replace(/\n/g, "\\n")}`,
    `LOCATION:${(location||"Telehealth").replace(/\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\n");
}
function downloadICSFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [step] = useState<0 | 6>(6); // show plan step for demo

  const needsPhysioPriority = true;
  const must = { total: 2 };
  const needsDentalClearance = true;
  const needsSLP = true;
  const needsGeri = true;

  // Example patient data for calendar holds
  const demo = { fullName: "Alex Patient", surgeryDate: "2025-10-01" };

  // Shared hold state
  const [hold, setHold] = useState({
    physio: { when: "", dur: 45 },
    dietitian: { when: "", dur: 30 },
    dental: { when: "", dur: 30 },
    slp: { when: "", dur: 45 },
    geriatric: { when: "", dur: 40 },
  });

  function renderHold(service: keyof typeof hold, title: string, details: string, location = "Telehealth") {
    return (
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Label className="text-xs">Hold:</Label>
        <Input
          type="datetime-local"
          value={hold[service].when}
          onChange={(e) => setHold({ ...hold, [service]: { ...hold[service], when: e.target.value } })}
          className="h-9 w-56"
        />
        <Input
          type="number"
          min={15}
          step={5}
          value={hold[service].dur}
          onChange={(e) => setHold({ ...hold, [service]: { ...hold[service], dur: Number(e.target.value) || hold[service].dur } })}
          className="h-9 w-20"
        />
        <Button variant="outline" onClick={() => {
          if (!hold[service].when) return alert("Pick a date & time for the hold first.");
          const start = new Date(hold[service].when);
          const end = new Date(start.getTime() + hold[service].dur * 60000);
          const link = buildCalendarLink({ title, details, location, start, end });
          window.open(link, "_blank", "noopener,noreferrer");
        }}>Add to Google</Button>
        <Button variant="outline" onClick={() => {
          if (!hold[service].when) return alert("Pick a date & time for the hold first.");
          const start = new Date(hold[service].when);
          const end = new Date(start.getTime() + hold[service].dur * 60000);
          const ics = buildICS({ title, details, location, start, end });
          downloadICSFile(`${service}-prehab.ics`, ics);
        }}>Download .ics</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Head & Neck Prehabilitation — Trial Prototype</h1>
      {step === 6 && (
        <div className="grid xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            {/* Physio */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Dumbbell className="h-5 w-5"/> Tele-Physiotherapy (core)</CardTitle>
                <CardDescription>Two video sessions + daily exercises (neck/shoulder, jaw mobility, aerobic).</CardDescription>
              </CardHeader>
              <CardContent className="text-sm">
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Session 1:</strong> baseline program; donor-site protection.</li>
                  <li><strong>Session 2:</strong> progressions; inspiratory muscle training.</li>
                </ul>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <Button asChild>
                    <a href="https://your-booking-platform.com/physio" target="_blank" rel="noopener noreferrer">Book physio</a>
                  </Button>
                  {needsPhysioPriority && <DestructiveBadge>Priority</DestructiveBadge>}
                </div>
                {renderHold("physio", `Tele-Physiotherapy with ${demo.fullName}`, "Prehabilitation physio session before surgery.")}
              </CardFooter>
            </Card>

            {/* Dietitian */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Apple className="h-5 w-5"/> Nutrition supplementation (core)</CardTitle>
                <CardDescription>Protein target ~1.2–1.5 g/kg/day; energy 25–30 kcal/kg (tailor to context).</CardDescription>
              </CardHeader>
              <CardContent className="text-sm">
                {must.total>=2 && <p className="font-medium">High risk: start ONS 2–3/day and book dietitian urgently.</p>}
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button asChild>
                  <a href="https://your-booking-platform.com/dietitian" target="_blank" rel="noopener noreferrer">Book dietitian</a>
                </Button>
                {renderHold("dietitian", `Dietitian telehealth with ${demo.fullName}`, "Nutrition optimisation before surgery.")}
              </CardFooter>
            </Card>

            {/* Dental */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Tooth className="h-5 w-5"/> Dental care (core)</CardTitle>
                <CardDescription>High‑fluoride toothpaste (if appropriate), interdental cleaning, denture care.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm">
                {needsDentalClearance && <p className="font-medium">Dental red flags detected — clearance required.</p>}
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button asChild>
                  <a href="https://your-booking-platform.com/dental" target="_blank" rel="noopener noreferrer">Refer to dental</a>
                </Button>
                {renderHold("dental", `Dental clearance for ${demo.fullName}`, "Complete dental clearance before surgery.", "Dental clinic")}
              </CardFooter>
            </Card>

            {/* Speech pathology */}
            {needsSLP && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl"><Stethoscope className="h-5 w-5"/> Speech pathology</CardTitle>
                  <CardDescription>EAT-10 ≥3 — book pre-op swallowing session.</CardDescription>
                </CardHeader>
                <CardFooter className="flex flex-col gap-3">
                  <Button asChild>
                    <a href="https://your-booking-platform.com/speech" target="_blank" rel="noopener noreferrer">Book SLP</a>
                  </Button>
                  {renderHold("slp", `Speech pathology with ${demo.fullName}`, "Swallowing safety prehab.")}
                </CardFooter>
              </Card>
            )}

            {/* Geriatric */}
            {needsGeri && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl"><Calendar className="h-5 w-5"/> Geriatric assessment</CardTitle>
                  <CardDescription>FRAIL ≥3 — comprehensive telehealth review.</CardDescription>
                </CardHeader>
                <CardFooter className="flex flex-col gap-3">
                  <Button asChild>
                    <a href="https://your-booking-platform.com/geriatric" target="_blank" rel="noopener noreferrer">Book geriatrician</a>
                  </Button>
                  {renderHold("geriatric", `Geriatric assessment for ${demo.fullName}`, "Comprehensive geriatric assessment telehealth.")}
                </CardFooter>
              </Card>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
