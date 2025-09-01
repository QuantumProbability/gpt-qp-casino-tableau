
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from "@/components/ui/table";
import { Slider } from "@/components/ui/slider";

const machinesInitiales = [
  {
    id: "M001",
    freq_rotation: 34,
    rtp: 96.1,
    revenus_jour: 472.5,
    jours_depuis_maintenance: 23,
    visuel: "fort",
    position: "central",
    trafic: 22,
  },
  {
    id: "M002",
    freq_rotation: 18,
    rtp: 93.2,
    revenus_jour: 312.0,
    jours_depuis_maintenance: 91,
    visuel: "moyen",
    position: "entrée",
    trafic: 12,
  },
  {
    id: "M003",
    freq_rotation: 42,
    rtp: 98.5,
    revenus_jour: 612.9,
    jours_depuis_maintenance: 7,
    visuel: "faible",
    position: "isolé",
    trafic: 30,
  },
];

export default function TableauInteractif() {
  const [machines, setMachines] = useState(machinesInitiales);
  const [minRTP, setMinRTP] = useState(90);

  const scoring = (m) => {
    const poids = {
      freq_rotation: 0.2,
      rtp: 0.15,
      revenus_jour: 0.2,
      jours_depuis_maintenance: 0.1,
      visuel: { faible: 1, moyen: 2, fort: 3 },
      position: { isolé: 1, central: 2, entrée: 3 },
      trafic: 0.15,
    };
    return (
      m.freq_rotation * poids.freq_rotation +
      m.rtp * poids.rtp +
      m.revenus_jour * poids.revenus_jour / 10 +
      (100 - m.jours_depuis_maintenance) * poids.jours_depuis_maintenance +
      poids.visuel[m.visuel] * 10 +
      poids.position[m.position] * 10 +
      m.trafic * poids.trafic
    );
  };

  const machinesFiltrees = machines
    .filter((m) => m.rtp >= minRTP)
    .map((m) => ({ ...m, score: scoring(m).toFixed(1) }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🎰 Tableau interactif des machines</h1>

      <div className="mb-4">
        <label className="font-semibold">🎯 RTP minimum : {minRTP}%</label>
        <Slider
          defaultValue={[minRTP]}
          min={90}
          max={100}
          step={0.1}
          onValueChange={([val]) => setMinRTP(val)}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Machine</TableHead>
            <TableHead>RPM</TableHead>
            <TableHead>RTP (%)</TableHead>
            <TableHead>€ / jour</TableHead>
            <TableHead>Maintenance (jours)</TableHead>
            <TableHead>Visuel</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Trafic</TableHead>
            <TableHead>Score</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {machinesFiltrees.map((m) => (
            <TableRow key={m.id}>
              <TableCell>{m.id}</TableCell>
              <TableCell>{m.freq_rotation}</TableCell>
              <TableCell>{m.rtp}</TableCell>
              <TableCell>{m.revenus_jour} €</TableCell>
              <TableCell>{m.jours_depuis_maintenance}</TableCell>
              <TableCell>{m.visuel}</TableCell>
              <TableCell>{m.position}</TableCell>
              <TableCell>{m.trafic}</TableCell>
              <TableCell>{m.score}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
