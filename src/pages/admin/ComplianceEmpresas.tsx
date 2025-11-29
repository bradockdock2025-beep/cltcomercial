import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  CalendarClock,
  Globe2,
  Shield,
  ShieldCheck,
  Users2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const crescimentoEmpresas = [
  { mes: "Jan", conformes: 820, pendentes: 92 },
  { mes: "Fev", conformes: 842, pendentes: 88 },
  { mes: "Mar", conformes: 871, pendentes: 84 },
  { mes: "Abr", conformes: 896, pendentes: 80 },
  { mes: "Mai", conformes: 928, pendentes: 76 },
  { mes: "Jun", conformes: 952, pendentes: 70 },
];

const distribuicaoPais = [
  { pais: "Brasil", conformes: 280, risco: 18 },
  { pais: "Portugal", conformes: 190, risco: 6 },
  { pais: "Angola", conformes: 165, risco: 9 },
  { pais: "Moçambique", conformes: 142, risco: 7 },
  { pais: "EUA", conformes: 120, risco: 4 },
];

const listaEmpresas = [
  { nome: "Atlantic Trade SA", pais: "Portugal", risco: "baixo", conformidade: 98, status: "Conforme", alertas: 1 },
  { nome: "Porto Global", pais: "Brasil", risco: "alto", conformidade: 82, status: "Pendência", alertas: 5 },
  { nome: "LogMed Solutions", pais: "Angola", risco: "medio", conformidade: 90, status: "Monitorado", alertas: 3 },
  { nome: "ViaMar Cargo", pais: "Brasil", risco: "alto", conformidade: 80, status: "Pendência", alertas: 6 },
  { nome: "TechParts Intl", pais: "EUA", risco: "baixo", conformidade: 96, status: "Conforme", alertas: 0 },
  { nome: "AgroExport Lda", pais: "Angola", risco: "medio", conformidade: 88, status: "Monitorado", alertas: 2 },
];

const auditoriasRecentes = [
  { empresa: "Atlantic Trade SA", tipo: "Auditoria documental", data: "2024-11-28", resultado: "Aprovado", score: "98%" },
  { empresa: "Porto Global", tipo: "Auditoria fiscal", data: "2024-11-26", resultado: "Ajustes", score: "82%" },
  { empresa: "LogMed Solutions", tipo: "Revisão de cadastro", data: "2024-11-24", resultado: "Aprovado", score: "91%" },
  { empresa: "ViaMar Cargo", tipo: "Auditoria de risco", data: "2024-11-22", resultado: "Plano de ação", score: "84%" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const statusStyles: Record<string, { label: string; className: string }> = {
  "Conforme": { label: "Conforme", className: "bg-success/15 text-success border-success/30" },
  "Pendência": { label: "Pendência", className: "bg-warning/15 text-warning border-warning/30" },
  "Monitorado": { label: "Monitorado", className: "bg-primary/10 text-primary border-primary/30" },
};

export default function ComplianceEmpresas() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Empresas</h1>
          <p className="text-muted-foreground">
            Visão completa das empresas sob gestão, nível de risco e histórico de auditorias.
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
                <SelectValue placeholder="Risco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="alto">Alto risco</SelectItem>
                <SelectItem value="medio">Médio risco</SelectItem>
                <SelectItem value="baixo">Baixo risco</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="ativos">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de conformidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativos">Ativas</SelectItem>
                <SelectItem value="pendentes">Pendências</SelectItem>
                <SelectItem value="bloqueadas">Bloqueadas</SelectItem>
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
          icon={ShieldCheck}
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
          title="Alertas por empresa"
          value="1.8"
          change="Média por entidade"
          changeType="neutral"
          icon={Users2}
          variant="default"
        />
        <StatCard
          title="Auditorias concluídas"
          value="74"
          change="+12 no período"
          changeType="positive"
          icon={Building2}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução de Empresas Conformes</CardTitle>
            <CardDescription>Empresas conformes e pendentes por mês</CardDescription>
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
                <Line type="monotone" dataKey="conformes" name="Conformes" stroke="hsl(var(--primary))" strokeWidth={3} />
                <Line type="monotone" dataKey="pendentes" name="Pendentes" stroke="hsl(var(--warning))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição por País</CardTitle>
            <CardDescription>Empresas conformes e itens de risco</CardDescription>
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
                <Bar dataKey="conformes" name="Conformes" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="risco" name="Risco alto" fill="hsl(var(--destructive))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Empresas Monitoradas</CardTitle>
          <CardDescription>Status de conformidade e alertas por entidade</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>País</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead>Conformidade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Alertas</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listaEmpresas.map((item) => (
                <TableRow key={item.nome}>
                  <TableCell className="font-medium">{item.nome}</TableCell>
                  <TableCell>{item.pais}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.conformidade}%</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusStyles[item.status].className} variant="outline">
                      {statusStyles[item.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.alertas}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Detalhar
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
            <CardDescription>Últimos resultados e scores de conformidade</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <ShieldCheck className="w-4 h-4" />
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
              {auditoriasRecentes.map((item) => (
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
