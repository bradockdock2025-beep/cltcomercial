import { Package, Truck, Clock, CheckCircle } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const embarquesMensal = [
  { mes: "Jan", embarques: 450, entregues: 420 },
  { mes: "Fev", embarques: 520, entregues: 490 },
  { mes: "Mar", embarques: 580, entregues: 560 },
  { mes: "Abr", embarques: 610, entregues: 590 },
  { mes: "Mai", embarques: 670, entregues: 650 },
  { mes: "Jun", embarques: 720, entregues: 700 },
];

const embarquesPorStatus = [
  { status: "Em Trânsito", value: 245, color: "hsl(var(--chart-1))" },
  { status: "Entregue", value: 1856, color: "hsl(var(--chart-2))" },
  { status: "Pendente", value: 89, color: "hsl(var(--chart-3))" },
  { status: "Atrasado", value: 34, color: "hsl(var(--chart-4))" },
];

const embarquesPorPais = [
  { pais: "Angola", embarques: 850 },
  { pais: "Moçambique", embarques: 620 },
  { pais: "África do Sul", embarques: 480 },
  { pais: "Namíbia", valor: 280 },
  { pais: "Zimbabué", embarques: 194 },
];

const embarcamentosRecentes = [
  {
    id: "EMB-2024-001",
    origem: "Luanda, Angola",
    destino: "Maputo, Moçambique",
    operador: "TransLog Africa",
    status: "Em Trânsito",
    dataPartida: "2024-01-15",
    previsaoChegada: "2024-01-18",
    carga: "Produtos Alimentares",
  },
  {
    id: "EMB-2024-002",
    origem: "Joanesburgo, África do Sul",
    destino: "Windhoek, Namíbia",
    operador: "Safari Logistics",
    status: "Entregue",
    dataPartida: "2024-01-12",
    previsaoChegada: "2024-01-14",
    carga: "Equipamentos Industriais",
  },
  {
    id: "EMB-2024-003",
    origem: "Maputo, Moçambique",
    destino: "Harare, Zimbabué",
    operador: "Cargo Express",
    status: "Pendente",
    dataPartida: "2024-01-16",
    previsaoChegada: "2024-01-19",
    carga: "Materiais de Construção",
  },
  {
    id: "EMB-2024-004",
    origem: "Luanda, Angola",
    destino: "Kinshasa, RDC",
    operador: "TransLog Africa",
    status: "Atrasado",
    dataPartida: "2024-01-10",
    previsaoChegada: "2024-01-13",
    carga: "Produtos Farmacêuticos",
  },
  {
    id: "EMB-2024-005",
    origem: "Durban, África do Sul",
    destino: "Maputo, Moçambique",
    operador: "Ocean Freight SA",
    status: "Em Trânsito",
    dataPartida: "2024-01-14",
    previsaoChegada: "2024-01-17",
    carga: "Maquinaria Pesada",
  },
];

const getStatusBadge = (status: string) => {
  const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    "Em Trânsito": "default",
    "Entregue": "secondary",
    "Pendente": "outline",
    "Atrasado": "destructive",
  };
  return <Badge variant={variants[status] || "default"}>{status}</Badge>;
};

export default function GestaoEmbarques() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gestão de Embarques</h1>
        <p className="text-muted-foreground mt-2">
          Controle de embarques, cargas em trânsito e logística
        </p>
      </div>

      <DashboardFilters />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total de Embarques"
          value="2,224"
          change="+12.5% vs mês anterior"
          changeType="positive"
          icon={Package}
          variant="default"
        />
        <StatCard
          title="Cargas em Trânsito"
          value="245"
          change="23 saíram nas últimas 24h"
          changeType="neutral"
          icon={Truck}
          variant="warning"
        />
        <StatCard
          title="Tempo Médio de Transporte"
          value="3.2 dias"
          change="-0.4 dias vs mês anterior"
          changeType="positive"
          icon={Clock}
          variant="success"
        />
        <StatCard
          title="Taxa de Entrega no Prazo"
          value="96.8%"
          change="+2.1% vs mês anterior"
          changeType="positive"
          icon={CheckCircle}
          variant="success"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Embarques por Mês</CardTitle>
            <CardDescription>Total vs Entregues</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={embarquesMensal}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="embarques"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Embarques"
                />
                <Line
                  type="monotone"
                  dataKey="entregues"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  name="Entregues"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status dos Embarques</CardTitle>
            <CardDescription>Distribuição por estado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={embarquesPorStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, percent }) =>
                    `${status}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {embarquesPorStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Embarques por País</CardTitle>
          <CardDescription>Volume de embarques por destino</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={embarquesPorPais}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="pais" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="embarques" fill="hsl(var(--chart-1))" name="Embarques" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Embarques Recentes</CardTitle>
          <CardDescription>Últimos embarques registrados no sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Origem</TableHead>
                <TableHead>Destino</TableHead>
                <TableHead>Operador</TableHead>
                <TableHead>Carga</TableHead>
                <TableHead>Partida</TableHead>
                <TableHead>Previsão</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {embarcamentosRecentes.map((embarque) => (
                <TableRow key={embarque.id}>
                  <TableCell className="font-medium">{embarque.id}</TableCell>
                  <TableCell>{embarque.origem}</TableCell>
                  <TableCell>{embarque.destino}</TableCell>
                  <TableCell>{embarque.operador}</TableCell>
                  <TableCell>{embarque.carga}</TableCell>
                  <TableCell>{embarque.dataPartida}</TableCell>
                  <TableCell>{embarque.previsaoChegada}</TableCell>
                  <TableCell>{getStatusBadge(embarque.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
