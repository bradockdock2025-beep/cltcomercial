import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { CheckCircle2, AlertTriangle, FileCheck, TrendingUp } from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const taxaConformidade = [
  { mes: "Jan", conformidade: 92.5, naoConformidade: 7.5 },
  { mes: "Fev", conformidade: 93.8, naoConformidade: 6.2 },
  { mes: "Mar", conformidade: 91.2, naoConformidade: 8.8 },
  { mes: "Abr", conformidade: 94.5, naoConformidade: 5.5 },
  { mes: "Mai", conformidade: 95.2, naoConformidade: 4.8 },
  { mes: "Jun", conformidade: 96.1, naoConformidade: 3.9 },
];

const conformidadePorPais = [
  { pais: "Angola", conformidade: 97.2, empresas: 145, pendencias: 4 },
  { pais: "Moçambique", conformidade: 95.8, empresas: 98, pendencias: 6 },
  { pais: "Portugal", conformidade: 98.5, empresas: 78, pendencias: 2 },
  { pais: "Brasil", conformidade: 93.4, empresas: 65, pendencias: 8 },
  { pais: "Cabo Verde", conformidade: 94.7, empresas: 42, pendencias: 5 },
];

const statusDocumental = [
  { categoria: "Conforme", total: 1248, percentual: 96.1 },
  { categoria: "Pendente", total: 35, percentual: 2.7 },
  { categoria: "Irregular", total: 16, percentual: 1.2 },
];

const topEmpresas = [
  { empresa: "AgroExport Lda", pais: "Angola", transacoes: 248, conformidade: 100, nivel: "Excelente" },
  { empresa: "MineralTrade SA", pais: "Moçambique", transacoes: 195, conformidade: 98.5, nivel: "Excelente" },
  { empresa: "OceanFish Group", pais: "Portugal", transacoes: 168, conformidade: 97.8, nivel: "Excelente" },
  { empresa: "CoffeeBeans Inc", pais: "Brasil", transacoes: 142, conformidade: 96.2, nivel: "Muito Bom" },
  { empresa: "SaltWorks Co", pais: "Cabo Verde", transacoes: 128, conformidade: 95.8, nivel: "Muito Bom" },
];

const irregularidades = [
  { id: "IRR-2024-005", empresa: "FastTrade Ltd", tipo: "Documentação Incompleta", severidade: "media", data: "2024-06-22" },
  { id: "IRR-2024-004", empresa: "QuickExport SA", tipo: "Declaração Incorreta", severidade: "alta", data: "2024-06-20" },
  { id: "IRR-2024-003", empresa: "GlobalShip Co", tipo: "Atraso Fiscal", severidade: "baixa", data: "2024-06-18" },
  { id: "IRR-2024-002", empresa: "CargoMaster Intl", tipo: "Valor Divergente", severidade: "media", data: "2024-06-15" },
  { id: "IRR-2024-001", empresa: "ExpressTrade LLC", tipo: "Classificação Errada", severidade: "alta", data: "2024-06-12" },
];

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"];

export default function ConformidadeFiscal() {
  const getSeveridadeBadge = (severidade: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      baixa: "secondary",
      media: "default",
      alta: "destructive",
    };
    return (
      <Badge variant={variants[severidade] || "outline"}>
        {severidade.charAt(0).toUpperCase() + severidade.slice(1)}
      </Badge>
    );
  };

  const getNivelBadge = (nivel: string) => {
    const variants: Record<string, "default" | "secondary"> = {
      "Excelente": "default",
      "Muito Bom": "secondary",
    };
    return (
      <Badge variant={variants[nivel] || "secondary"}>
        {nivel}
      </Badge>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Conformidade Fiscal</h1>
          <p className="text-muted-foreground">
            Análise de conformidade tributária e documentação das empresas
          </p>
        </div>
        <DashboardFilters />
      </div>

      {/* KPIs Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Taxa de Conformidade"
          value="96.1%"
          change="+0.9% vs mês anterior"
          changeType="positive"
          icon={CheckCircle2}
          variant="success"
        />
        <StatCard
          title="Empresas Conformes"
          value="1.248"
          change="De 1.299 totais"
          changeType="positive"
          icon={FileCheck}
          variant="default"
        />
        <StatCard
          title="Pendências Ativas"
          value="35"
          change="-8 vs mês anterior"
          changeType="positive"
          icon={TrendingUp}
          variant="default"
        />
        <StatCard
          title="Irregularidades"
          value="16"
          change="-3 vs mês anterior"
          changeType="positive"
          icon={AlertTriangle}
          variant="warning"
        />
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Evolução da Taxa de Conformidade</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={taxaConformidade}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" domain={[85, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="conformidade"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Conformidade (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Documental</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusDocumental}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ categoria, percentual }) => `${categoria}: ${percentual}%`}
                  outerRadius={100}
                  fill="hsl(var(--chart-1))"
                  dataKey="total"
                >
                  {statusDocumental.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Conformidade por País */}
      <Card>
        <CardHeader>
          <CardTitle>Conformidade Fiscal por País</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conformidadePorPais}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="pais" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" domain={[90, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Bar dataKey="conformidade" fill="hsl(var(--chart-1))" name="Taxa de Conformidade (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Tabela de Conformidade por País */}
      <Card>
        <CardHeader>
          <CardTitle>Detalhamento por País</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>País</TableHead>
                <TableHead className="text-right">Taxa de Conformidade</TableHead>
                <TableHead className="text-right">Empresas Ativas</TableHead>
                <TableHead className="text-right">Pendências</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {conformidadePorPais.map((item) => (
                <TableRow key={item.pais}>
                  <TableCell className="font-medium">{item.pais}</TableCell>
                  <TableCell className="text-right">
                    <span className="text-success font-semibold">{item.conformidade}%</span>
                  </TableCell>
                  <TableCell className="text-right">{item.empresas}</TableCell>
                  <TableCell className="text-right">{item.pendencias}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Top Empresas Conformes */}
      <Card>
        <CardHeader>
          <CardTitle>Top 5 Empresas com Melhor Conformidade</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>País</TableHead>
                <TableHead className="text-right">Transações</TableHead>
                <TableHead className="text-right">Conformidade</TableHead>
                <TableHead className="text-right">Nível</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topEmpresas.map((item) => (
                <TableRow key={item.empresa}>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.pais}</TableCell>
                  <TableCell className="text-right">{item.transacoes}</TableCell>
                  <TableCell className="text-right">
                    <span className="text-success font-semibold">{item.conformidade}%</span>
                  </TableCell>
                  <TableCell className="text-right">{getNivelBadge(item.nivel)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Irregularidades Recentes */}
      <Card>
        <CardHeader>
          <CardTitle>Irregularidades Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Tipo de Irregularidade</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Severidade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {irregularidades.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.tipo}</TableCell>
                  <TableCell>{new Date(item.data).toLocaleDateString('pt-PT')}</TableCell>
                  <TableCell className="text-right">{getSeveridadeBadge(item.severidade)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
