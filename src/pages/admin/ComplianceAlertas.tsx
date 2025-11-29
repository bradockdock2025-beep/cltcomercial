import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock3,
  FileWarning,
  Filter,
  Globe2,
  Shield,
  TimerReset,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const alertasResumo = [
  {
    id: "#AL-9042",
    empresa: "Atlantic Trade SA",
    tipo: "Origem não comprovada",
    severidade: "critico",
    prazo: "4h",
    responsavel: "Equipe Fiscal",
    status: "Aberto",
  },
  {
    id: "#AL-9035",
    empresa: "Porto Global",
    tipo: "Documento vencido",
    severidade: "alto",
    prazo: "8h",
    responsavel: "Compliance",
    status: "Em validação",
  },
  {
    id: "#AL-9032",
    empresa: "LogMed Solutions",
    tipo: "Classificação NCM divergente",
    severidade: "medio",
    prazo: "12h",
    responsavel: "Tributos",
    status: "Aberto",
  },
  {
    id: "#AL-9029",
    empresa: "ViaMar Cargo",
    tipo: "Seguro aduaneiro faltante",
    severidade: "alto",
    prazo: "6h",
    responsavel: "Risco",
    status: "Escalado",
  },
  {
    id: "#AL-9023",
    empresa: "TechParts Intl",
    tipo: "Falta de evidência fiscal",
    severidade: "medio",
    prazo: "16h",
    responsavel: "Fiscal",
    status: "Aberto",
  },
  {
    id: "#AL-9019",
    empresa: "AgroExport Lda",
    tipo: "Valor declarado fora do padrão",
    severidade: "critico",
    prazo: "2h",
    responsavel: "Operações",
    status: "Escalado",
  },
];

const linhaAlertas = [
  { dia: "Seg", abertos: 32, resolvidos: 21 },
  { dia: "Ter", abertos: 41, resolvidos: 29 },
  { dia: "Qua", abertos: 37, resolvidos: 33 },
  { dia: "Qui", abertos: 45, resolvidos: 35 },
  { dia: "Sex", abertos: 52, resolvidos: 40 },
  { dia: "Sáb", abertos: 24, resolvidos: 18 },
  { dia: "Dom", abertos: 18, resolvidos: 12 },
];

const barrasTipo = [
  { tipo: "Documental", total: 42, cor: "hsl(var(--primary))" },
  { tipo: "Fiscal", total: 36, cor: "hsl(var(--warning))" },
  { tipo: "Risco", total: 28, cor: "hsl(var(--destructive))" },
  { tipo: "Logístico", total: 21, cor: "hsl(var(--chart-1, 217 91% 60%))" },
];

const filaPrioridades = [
  { titulo: "Pendências críticas", quantidade: 12, sla: "SLA 4h", cor: "bg-destructive/10 text-destructive border-destructive/30" },
  { titulo: "Alertas de risco médio", quantidade: 21, sla: "SLA 12h", cor: "bg-warning/15 text-warning border-warning/30" },
  { titulo: "Validações documentais", quantidade: 33, sla: "SLA 24h", cor: "bg-primary/10 text-primary border-primary/30" },
];

const severidadeStyles: Record<string, { label: string; className: string }> = {
  critico: { label: "Crítico", className: "bg-destructive/10 text-destructive border-destructive/30" },
  alto: { label: "Alto", className: "bg-warning/15 text-warning border-warning/30" },
  medio: { label: "Médio", className: "bg-primary/10 text-primary border-primary/30" },
};

export default function ComplianceAlertas() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Conformidade & Alertas</h1>
          <p className="text-muted-foreground">
            Monitoramento de alertas críticos, filas priorizadas e SLA de resolução.
          </p>
        </div>

        <div className="grid gap-3 bg-card border rounded-xl shadow-card p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <Clock3 className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="7">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Últimos 7 dias</SelectItem>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 3 meses</SelectItem>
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
                <SelectItem value="all">Todos os países</SelectItem>
                <SelectItem value="br">Brasil</SelectItem>
                <SelectItem value="pt">Portugal</SelectItem>
                <SelectItem value="ao">Angola</SelectItem>
                <SelectItem value="mz">Moçambique</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Tipo de alerta" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="documental">Documental</SelectItem>
                <SelectItem value="fiscal">Fiscal</SelectItem>
                <SelectItem value="risco">Risco</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="critico">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Severidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critico">Crítico</SelectItem>
                <SelectItem value="alto">Alto</SelectItem>
                <SelectItem value="medio">Médio</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Alertas críticos ativos"
          value="12"
          change="+3 vs ontem"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Alertas pendentes"
          value="48"
          change="21 SLA < 12h"
          changeType="neutral"
          icon={Bell}
          variant="warning"
        />
        <StatCard
          title="Documentos vencendo"
          value="27"
          change="Expiram em 15 dias"
          changeType="negative"
          icon={FileWarning}
          variant="default"
        />
        <StatCard
          title="SLA médio de resolução"
          value="6h 40m"
          change="-35m vs semana passada"
          changeType="positive"
          icon={TimerReset}
          variant="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Tendência de Alertas</CardTitle>
              <CardDescription>Alertas abertos vs resolvidos por dia</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <AlertCircle className="w-4 h-4" />
              Monitoramento contínuo
            </Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={linhaAlertas}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="dia" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="abertos" name="Abertos" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive)/0.1)" strokeWidth={3} />
                <Area type="monotone" dataKey="resolvidos" name="Resolvidos" stroke="hsl(var(--success))" fill="hsl(var(--success)/0.12)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição por Tipo</CardTitle>
            <CardDescription>Tipos de alerta e volume</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={barrasTipo}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="tipo" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="total" radius={[10, 10, 0, 0]}>
                  {barrasTipo.map((item, idx) => (
                    <Cell key={item.tipo} fill={item.cor} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Alertas Ativos</CardTitle>
            <CardDescription>Filas priorizadas por severidade e prazo</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Severidade</TableHead>
                  <TableHead>Prazo</TableHead>
                  <TableHead>Responsável</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alertasResumo.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell className="font-medium">{item.empresa}</TableCell>
                    <TableCell>{item.tipo}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={severidadeStyles[item.severidade].className}>
                        {severidadeStyles[item.severidade].label}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.prazo}</TableCell>
                    <TableCell>{item.responsavel}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">
                        Analisar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Filas priorizadas</CardTitle>
              <CardDescription>Alertas ordenados por criticidade</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {filaPrioridades.map((item) => (
                <div key={item.titulo} className={`flex items-center justify-between rounded-lg border p-3 ${item.cor}`}>
                  <div>
                    <p className="font-semibold">{item.titulo}</p>
                    <p className="text-sm text-muted-foreground">{item.sla}</p>
                  </div>
                  <Badge variant="outline">{item.quantidade}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle>Performance de resolução</CardTitle>
                <CardDescription>Alertas críticos resolvidos no prazo</CardDescription>
              </div>
              <Badge variant="secondary">
                <CheckCircle2 className="w-4 h-4 mr-1" />
                88%
              </Badge>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• 12 críticos em aberto</p>
              <p>• 4 escalados para auditoria</p>
              <p>• 18 aguardando evidência documental</p>
              <p>• SLA médio 6h 40m</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
