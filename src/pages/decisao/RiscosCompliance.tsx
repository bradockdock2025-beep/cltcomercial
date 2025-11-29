import { Shield, AlertTriangle, XCircle, Activity, Eye, Lock } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const riskTrend = [
  { week: "S1", baixo: 145, medio: 32, alto: 8 },
  { week: "S2", baixo: 152, medio: 28, alto: 12 },
  { week: "S3", baixo: 168, medio: 35, alto: 9 },
  { week: "S4", baixo: 175, medio: 30, alto: 7 },
  { week: "S5", baixo: 182, medio: 25, alto: 11 },
  { week: "S6", baixo: 195, medio: 28, alto: 6 },
];

const evasionAlerts = [
  { tipo: "Subfaturamento", casos: 42, valor: "€1.2M", prioridade: "alta" },
  { tipo: "Origem Duvidosa", casos: 28, valor: "€850k", prioridade: "alta" },
  { tipo: "Classificação Incorreta", casos: 35, valor: "€680k", prioridade: "média" },
  { tipo: "Documentação Incompleta", casos: 51, valor: "€420k", prioridade: "média" },
  { tipo: "Valor Declarado Suspeito", casos: 19, valor: "€390k", prioridade: "alta" },
];

const suspiciousTransactions = [
  { id: "TRX-89234", empresa: "Import Fast Ltd", valor: "€125,000", risco: "Alto", motivo: "Subfaturamento detectado", data: "2024-12-08" },
  { id: "TRX-89156", empresa: "Global Traders", valor: "€98,500", risco: "Alto", motivo: "Origem não comprovada", data: "2024-12-07" },
  { id: "TRX-88932", empresa: "Tech Import SA", valor: "€87,200", risco: "Médio", motivo: "Classificação suspeita", data: "2024-12-07" },
  { id: "TRX-88821", empresa: "Express Cargo", valor: "€76,800", risco: "Alto", motivo: "Documentação incompleta", data: "2024-12-06" },
  { id: "TRX-88654", empresa: "Trading Solutions", valor: "€62,300", risco: "Médio", motivo: "Valor abaixo da média", data: "2024-12-06" },
];

const riskCategories = [
  { category: "Fiscal", score: 85 },
  { category: "Documental", score: 78 },
  { category: "Operacional", score: 92 },
  { category: "Compliance", score: 88 },
  { category: "Fraude", score: 82 },
  { category: "Reputacional", score: 90 },
];

const blockedTransactions = [
  { month: "Jul", bloqueadas: 18, liberadas: 12, rejeitadas: 6 },
  { month: "Ago", bloqueadas: 22, liberadas: 15, rejeitadas: 7 },
  { month: "Set", bloqueadas: 16, liberadas: 11, rejeitadas: 5 },
  { month: "Out", bloqueadas: 25, liberadas: 18, rejeitadas: 7 },
  { month: "Nov", bloqueadas: 19, liberadas: 14, rejeitadas: 5 },
  { month: "Dez", bloqueadas: 21, liberadas: 16, rejeitadas: 5 },
];

const RiscosCompliance = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Riscos e Compliance</h1>
        <p className="text-muted-foreground mt-2">
          Monitoramento de transações suspeitas, alertas de evasão fiscal e análise de risco
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Transações Suspeitas"
          value="175"
          change="-8.3% vs período anterior"
          changeType="positive"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          title="Transações em Bloqueio"
          value="21"
          change="Em análise"
          changeType="neutral"
          icon={Lock}
          variant="destructive"
        />
        <StatCard
          title="Nível de Risco Médio"
          value="Médio"
          change="Estável"
          changeType="neutral"
          icon={Shield}
          variant="warning"
        />
        <StatCard
          title="Alertas de Evasão"
          value="175"
          change="-12.5% vs período anterior"
          changeType="positive"
          icon={Eye}
          variant="default"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Evolução do Nível de Risco (Últimas 6 Semanas)</CardTitle>
            <CardDescription>Distribuição semanal por categoria de risco</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={riskTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="alto"
                  stackId="1"
                  stroke="hsl(var(--destructive))"
                  fill="hsl(var(--destructive))"
                  name="Alto Risco"
                />
                <Area
                  type="monotone"
                  dataKey="medio"
                  stackId="1"
                  stroke="hsl(var(--warning))"
                  fill="hsl(var(--warning))"
                  name="Médio Risco"
                />
                <Area
                  type="monotone"
                  dataKey="baixo"
                  stackId="1"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  name="Baixo Risco"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Análise de Risco por Categoria</CardTitle>
            <CardDescription>Score de conformidade em diferentes dimensões</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={riskCategories}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="category" stroke="hsl(var(--muted-foreground))" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="hsl(var(--muted-foreground))" />
                <Radar
                  name="Score de Conformidade"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alertas de Evasão Fiscal */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Alertas de Evasão Fiscal por Tipo</CardTitle>
          <CardDescription>Casos detectados e valor estimado de evasão</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {evasionAlerts.map((alert) => (
              <div
                key={alert.tipo}
                className="flex items-center justify-between p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <AlertTriangle
                    className={`w-8 h-8 ${
                      alert.prioridade === "alta" ? "text-destructive" : "text-warning"
                    }`}
                  />
                  <div>
                    <p className="font-semibold text-foreground">{alert.tipo}</p>
                    <p className="text-sm text-muted-foreground">{alert.casos} casos detectados</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-foreground">{alert.valor}</p>
                  <Badge variant={alert.prioridade === "alta" ? "destructive" : "secondary"}>
                    {alert.prioridade} prioridade
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Transações Suspeitas Recentes</CardTitle>
                <CardDescription>Requer análise e aprovação</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                Ver Todas
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Risco</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suspiciousTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-mono text-xs">{transaction.id}</TableCell>
                    <TableCell className="font-medium">{transaction.empresa}</TableCell>
                    <TableCell className="font-semibold">{transaction.valor}</TableCell>
                    <TableCell>
                      <Badge variant={transaction.risco === "Alto" ? "destructive" : "secondary"}>
                        {transaction.risco}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{transaction.motivo}</TableCell>
                    <TableCell className="text-sm">{transaction.data}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        Analisar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Transações Bloqueadas</CardTitle>
            <CardDescription>Status de resolução mensal</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={blockedTransactions}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="bloqueadas" fill="hsl(var(--warning))" name="Bloqueadas" radius={[4, 4, 0, 0]} />
                <Bar dataKey="liberadas" fill="hsl(var(--success))" name="Liberadas" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rejeitadas" fill="hsl(var(--destructive))" name="Rejeitadas" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RiscosCompliance;
