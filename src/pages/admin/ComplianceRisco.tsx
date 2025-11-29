import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Layers,
  Lock,
  Radar,
  Shield,
  ShieldCheck,
  ShieldOff,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const tendenciaRisco = [
  { mes: "Jan", alto: 18, medio: 34, baixo: 48 },
  { mes: "Fev", alto: 21, medio: 32, baixo: 47 },
  { mes: "Mar", alto: 19, medio: 35, baixo: 46 },
  { mes: "Abr", alto: 22, medio: 33, baixo: 45 },
  { mes: "Mai", alto: 20, medio: 31, baixo: 49 },
  { mes: "Jun", alto: 17, medio: 30, baixo: 53 },
];

const riscoPorSegmento = [
  { segmento: "Tecnologia", risco: 32, incidentes: 11 },
  { segmento: "Farma", risco: 28, incidentes: 9 },
  { segmento: "Logística", risco: 22, incidentes: 7 },
  { segmento: "Manufatura", risco: 18, incidentes: 5 },
  { segmento: "Energia", risco: 16, incidentes: 6 },
];

const distribuicaoRisco = [
  { name: "Baixo", value: 52, color: "hsl(var(--success))" },
  { name: "Médio", value: 33, color: "hsl(var(--warning))" },
  { name: "Alto", value: 15, color: "hsl(var(--destructive))" },
];

const incidentes = [
  { id: "#RS-210", tipo: "Tentativa de fraude fiscal", empresa: "Atlantic Trade SA", data: "2024-11-28", impacto: "alto", status: "Mitigado" },
  { id: "#RS-207", tipo: "Documento falsificado", empresa: "Porto Global", data: "2024-11-25", impacto: "alto", status: "Em investigação" },
  { id: "#RS-204", tipo: "Origem não comprovada", empresa: "LogMed Solutions", data: "2024-11-22", impacto: "medio", status: "Aguardar evidência" },
  { id: "#RS-198", tipo: "Seguro aduaneiro inválido", empresa: "ViaMar Cargo", data: "2024-11-18", impacto: "medio", status: "Reprocessando" },
  { id: "#RS-192", tipo: "NCM divergente", empresa: "TechParts Intl", data: "2024-11-15", impacto: "baixo", status: "Corrigido" },
];

const politicas = [
  { nome: "Lista de Países Sensíveis", versao: "v3.4", status: "Ativa", impacto: "alto" },
  { nome: "Regras de Validação HS Code", versao: "v2.9", status: "Ativa", impacto: "medio" },
  { nome: "Bloqueio automático de fraude", versao: "v1.7", status: "Ativa", impacto: "alto" },
  { nome: "Revisão manual documental", versao: "v2.3", status: "Ativa", impacto: "medio" },
  { nome: "SLA de resposta crítica", versao: "v1.5", status: "Ativa", impacto: "alto" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function ComplianceRisco() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Risco & Segurança</h1>
          <p className="text-muted-foreground">
            Monitoramento de risco fiscal/aduaneiro, políticas ativas e incidentes recentes.
          </p>
        </div>

        <div className="grid gap-3 bg-card border rounded-xl shadow-card p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="30">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 90 dias</SelectItem>
                <SelectItem value="365">Últimos 12 meses</SelectItem>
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
                <SelectItem value="us">EUA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="fraude">Fraude</SelectItem>
                <SelectItem value="documental">Documental</SelectItem>
                <SelectItem value="fiscal">Fiscal/Tributário</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Severidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Em risco</SelectItem>
                <SelectItem value="alto">Alto</SelectItem>
                <SelectItem value="medio">Médio</SelectItem>
                <SelectItem value="baixo">Baixo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Eventos de risco alto"
          value="21"
          change="+3 vs período anterior"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Políticas ativas"
          value="18"
          change="6 com bloqueio automático"
          changeType="neutral"
          icon={ShieldCheck}
          variant="success"
        />
        <StatCard
          title="Aderência às políticas"
          value="93%"
          change="+2.1% vs mês anterior"
          changeType="positive"
          icon={BadgeCheck}
          variant="default"
        />
        <StatCard
          title="SLA médio de resposta"
          value="3h 50m"
          change="-25m vs semana passada"
          changeType="positive"
          icon={CheckCircle2}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Tendência de Nível de Risco</CardTitle>
            <CardDescription>Distribuição de eventos alto/médio/baixo</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={tendenciaRisco}>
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
                <Area type="monotone" dataKey="alto" name="Alto" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive)/0.12)" strokeWidth={3} />
                <Area type="monotone" dataKey="medio" name="Médio" stroke="hsl(var(--warning))" fill="hsl(var(--warning)/0.12)" strokeWidth={3} />
                <Area type="monotone" dataKey="baixo" name="Baixo" stroke="hsl(var(--success))" fill="hsl(var(--success)/0.1)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição de Risco</CardTitle>
            <CardDescription>Eventos por severidade</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distribuicaoRisco}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {distribuicaoRisco.map((entry, index) => (
                      <Cell key={`risco-${index}`} fill={entry.color} />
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
              {distribuicaoRisco.map((item) => (
                <div key={item.name} className="rounded-lg border bg-muted/40 p-3">
                  <p className="text-muted-foreground">{item.name}</p>
                  <p className="text-2xl font-bold">{item.value}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Risco por Segmento</CardTitle>
            <CardDescription>Segmentos sensíveis e incidentes associados</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={riscoPorSegmento}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="segmento" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="risco" name="Risco" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="incidentes" name="Incidentes" fill="hsl(var(--warning))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Políticas e Controles</CardTitle>
              <CardDescription>Regras ativas e nível de impacto</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <Lock className="w-4 h-4" />
              Enforcement on
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {politicas.map((item) => (
              <div
                key={item.nome}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-3"
              >
                <div>
                  <p className="font-semibold">{item.nome}</p>
                  <p className="text-sm text-muted-foreground">Versão {item.versao}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{item.status}</Badge>
                  <Badge className={item.impacto === "alto" ? "bg-destructive/10 text-destructive border-destructive/30" : "bg-warning/15 text-warning border-warning/30"} variant="outline">
                    {item.impacto === "alto" ? "Alto impacto" : "Médio impacto"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Incidentes Recentes</CardTitle>
            <CardDescription>Eventos de risco fiscal/aduaneiro em investigação</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Radar className="w-4 h-4" />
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
                <TableHead>Status</TableHead>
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
                    <Badge className={riscoStyles[item.impacto].className} variant="outline">
                      {riscoStyles[item.impacto].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.status}</Badge>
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
