import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Layers,
  Shield,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const crescimentoEmpresas = [
  { mes: "Jan", arrecadacao: 1.8, impostos: 0.42 },
  { mes: "Fev", arrecadacao: 1.9, impostos: 0.45 },
  { mes: "Mar", arrecadacao: 2.1, impostos: 0.49 },
  { mes: "Abr", arrecadacao: 2.0, impostos: 0.47 },
  { mes: "Mai", arrecadacao: 2.2, impostos: 0.51 },
  { mes: "Jun", arrecadacao: 2.4, impostos: 0.56 },
];

const distribuicaoPais = [
  { pais: "Brasil", arrecadacao: 2.8, impostos: 0.7 },
  { pais: "Portugal", arrecadacao: 2.1, impostos: 0.55 },
  { pais: "Angola", arrecadacao: 1.8, impostos: 0.46 },
  { pais: "Moçambique", arrecadacao: 1.6, impostos: 0.4 },
  { pais: "EUA", arrecadacao: 1.3, impostos: 0.35 },
];

const empresas = [
  { empresa: "Atlantic Trade SA", pais: "Portugal", arrecadacao: "€ 2.4M", impostos: "€ 610K", score: "A", tendencia: "up", alertas: 1 },
  { empresa: "Porto Global", pais: "Brasil", arrecadacao: "€ 1.9M", impostos: "€ 485K", score: "B", tendencia: "down", alertas: 5 },
  { empresa: "LogMed Solutions", pais: "Angola", arrecadacao: "€ 1.6M", impostos: "€ 420K", score: "A-", tendencia: "up", alertas: 3 },
  { empresa: "ViaMar Cargo", pais: "Brasil", arrecadacao: "€ 1.4M", impostos: "€ 375K", score: "B", tendencia: "down", alertas: 6 },
  { empresa: "TechParts Intl", pais: "EUA", arrecadacao: "€ 1.1M", impostos: "€ 295K", score: "A", tendencia: "up", alertas: 0 },
  { empresa: "AgroExport Lda", pais: "Angola", arrecadacao: "€ 980K", impostos: "€ 240K", score: "B+", tendencia: "up", alertas: 2 },
];

const auditorias = [
  { empresa: "Atlantic Trade SA", tipo: "Auditoria fiscal", data: "2024-11-28", resultado: "Aprovado", score: "98%" },
  { empresa: "Porto Global", tipo: "Auditoria financeira", data: "2024-11-26", resultado: "Ajustes", score: "82%" },
  { empresa: "LogMed Solutions", tipo: "Revisão documental", data: "2024-11-24", resultado: "Aprovado", score: "91%" },
  { empresa: "ViaMar Cargo", tipo: "Auditoria de risco", data: "2024-11-22", resultado: "Plano de ação", score: "84%" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroEmpresas() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Empresas — Visão Financeira</h1>
          <p className="text-muted-foreground">
            Top contribuidores, risco financeiro e histórico de auditorias do perfil Admin Financeiro/ESG.
          </p>
        </div>

        <div className="grid gap-3 bg-card border rounded-xl shadow-card p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="90">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 dias</SelectItem>
                <SelectItem value="90">90 dias</SelectItem>
                <SelectItem value="360">12 meses</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="País" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="br">Brasil</SelectItem>
                <SelectItem value="pt">Portugal</SelectItem>
                <SelectItem value="ao">Angola</SelectItem>
                <SelectItem value="mz">Moçambique</SelectItem>
                <SelectItem value="us">EUA</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Risco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Todas</SelectItem>
                <SelectItem value="alto">Alto risco</SelectItem>
                <SelectItem value="medio">Médio risco</SelectItem>
                <SelectItem value="baixo">Baixo risco</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="status">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="status">Ativas</SelectItem>
                <SelectItem value="pendentes">Pendentes</SelectItem>
                <SelectItem value="auditoria">Em auditoria</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Empresas conformes"
          value="952"
          change="+3.8% vs mês anterior"
          changeType="positive"
          icon={BadgeCheck}
          variant="success"
        />
        <StatCard
          title="Empresas monitoradas"
          value="124"
          change="Risco médio/alto"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Arrecadação média"
          value="€ 186K"
          change="Por empresa no período"
          changeType="neutral"
          icon={BarChart3}
          variant="default"
        />
        <StatCard
          title="Aderência financeira"
          value="93%"
          change="+2.1% vs mês anterior"
          changeType="positive"
          icon={CheckCircle2}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução Financeira por Empresa</CardTitle>
            <CardDescription>Arrecadação e impostos recolhidos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={crescimentoEmpresas}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="arrecadacao" name="Arrecadação (€ mi)" stroke="hsl(var(--primary))" strokeWidth={3} />
                <Line type="monotone" dataKey="impostos" name="Impostos (€ mi)" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição por País</CardTitle>
            <CardDescription>Arrecadação e impostos por território</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={distribuicaoPais}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="pais" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="arrecadacao" name="Arrecadação (€ mi)" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="impostos" name="Impostos (€ mi)" fill="hsl(var(--warning))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Empresas Monitoradas</CardTitle>
          <CardDescription>Status financeiro e alertas</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>País</TableHead>
                <TableHead>Arrecadação</TableHead>
                <TableHead>Impostos</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Alertas</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {empresas.map((item) => (
                <TableRow key={item.empresa}>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.pais}</TableCell>
                  <TableCell>{item.arrecadacao}</TableCell>
                  <TableCell>{item.impostos}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.score}</Badge>
                  </TableCell>
                  <TableCell>{item.alertas}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Acessar Perfil Financeiro
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Auditorias Recentes</CardTitle>
            <CardDescription>Resultados e scores de conformidade</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Evidências registradas
          </Badge>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Resultado</TableHead>
                <TableHead className="text-right">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditorias.map((item) => (
                <TableRow key={`${item.empresa}-${item.data}`}>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.tipo}</TableCell>
                  <TableCell>{new Date(item.data).toLocaleDateString("pt-PT")}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.resultado}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{item.score}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
