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
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const emissoesTrend = [
  { mes: "Jan", meta: 210, real: 220 },
  { mes: "Fev", meta: 205, real: 198 },
  { mes: "Mar", meta: 200, real: 192 },
  { mes: "Abr", meta: 195, real: 188 },
  { mes: "Mai", meta: 190, real: 182 },
  { mes: "Jun", meta: 185, real: 178 },
];

const esgPorEmpresa = [
  { empresa: "Atlantic Trade SA", ambiental: 88, social: 82, governanca: 91 },
  { empresa: "Porto Global", ambiental: 74, social: 79, governanca: 84 },
  { empresa: "LogMed Solutions", ambiental: 81, social: 77, governanca: 86 },
  { empresa: "ViaMar Cargo", ambiental: 72, social: 75, governanca: 80 },
  { empresa: "TechParts Intl", ambiental: 90, social: 83, governanca: 92 },
];

const esgMix = [
  { name: "Ambiental", value: 45, color: "hsl(var(--success))" },
  { name: "Social", value: 30, color: "hsl(var(--warning))" },
  { name: "Governança", value: 25, color: "hsl(var(--primary))" },
];

const iniciativas = [
  { titulo: "Transporte verde", detalhe: "Frota híbrida em rotas BR→PT", status: "Em andamento" },
  { titulo: "Segurança operacional", detalhe: "Treinamento trimestral concluído", status: "Concluído" },
  { titulo: "Transparência fiscal", detalhe: "Relatórios públicos mensais", status: "Ativo" },
  { titulo: "Programa local", detalhe: "38% de emprego local", status: "Ativo" },
];

const incidentes = [
  { id: "#ESG-210", tipo: "Emissão acima da meta", empresa: "Porto Global", data: "2024-11-28", impacto: "medio" },
  { id: "#ESG-205", tipo: "Ocorrência de segurança", empresa: "ViaMar Cargo", data: "2024-11-24", impacto: "alto" },
  { id: "#ESG-201", tipo: "Relatório atrasado", empresa: "LogMed Solutions", data: "2024-11-20", impacto: "medio" },
  { id: "#ESG-198", tipo: "Descumprimento ambiental", empresa: "Atlantic Trade SA", data: "2024-11-18", impacto: "alto" },
];

const impactoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroEsgIndicadores() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Indicadores ESG</h1>
          <p className="text-muted-foreground">
            Desempenho ambiental, social e de governança com metas, riscos e iniciativas ativas.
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
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="ambiental">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Indicador" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ambiental">Ambiental</SelectItem>
                <SelectItem value="social">Social</SelectItem>
                <SelectItem value="governanca">Governança</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Em risco</SelectItem>
                <SelectItem value="conformes">Conformes</SelectItem>
                <SelectItem value="alertas">Alertas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Score ESG Global"
          value="A-"
          change="Ambiental 88 • Gov 91"
          changeType="positive"
          icon={BarChart3}
          variant="success"
        />
        <StatCard
          title="Emissões (tCO₂e)"
          value="178"
          change="-3.5% vs mês anterior"
          changeType="positive"
          icon={Leaf}
          variant="default"
        />
        <StatCard
          title="Segurança operacional"
          value="92%"
          change="2 incidentes leves"
          changeType="neutral"
          icon={ShieldCheck}
          variant="warning"
        />
        <StatCard
          title="Alertas ESG"
          value="8"
          change="3 críticos"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Evolução de Emissões</CardTitle>
            <CardDescription>Meta vs real (tCO₂e) por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={emissoesTrend}>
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
                <Line type="monotone" dataKey="meta" name="Meta" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="real" name="Real" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Score ESG por Empresa</CardTitle>
            <CardDescription>Ambiental, Social e Governança</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={esgPorEmpresa}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="empresa" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 12 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="ambiental" name="Ambiental" fill="hsl(var(--success))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="social" name="Social" fill="hsl(var(--warning))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="governanca" name="Governança" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Distribuição ESG</CardTitle>
            <CardDescription>Peso dos pilares no resultado global</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={esgMix}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {esgMix.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              {esgMix.map((item) => (
                <div key={item.name} className="rounded-lg border bg-muted/40 p-3">
                  <p className="text-muted-foreground">{item.name}</p>
                  <p className="text-2xl font-bold">{item.value}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Iniciativas ESG</CardTitle>
            <CardDescription>Programas e status</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {iniciativas.map((item) => (
              <div key={item.titulo} className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
                <div>
                  <p className="font-semibold">{item.titulo}</p>
                  <p className="text-sm text-muted-foreground">{item.detalhe}</p>
                </div>
                <Badge variant="secondary">{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Incidentes ESG</CardTitle>
            <CardDescription>Eventos e impacto nos pilares</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Sparkles className="w-4 h-4" />
            Monitoramento ativo
          </Badge>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Impacto</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidentes.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.tipo}</TableCell>
                  <TableCell>{item.empresa}</TableCell>
                  <TableCell>{new Date(item.data).toLocaleDateString("pt-PT")}</TableCell>
                  <TableCell>
                    <Badge className={impactoStyles[item.impacto].className} variant="outline">
                      {impactoStyles[item.impacto].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Acompanhar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
