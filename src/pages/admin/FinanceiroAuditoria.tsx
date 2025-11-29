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
  FileSearch,
  Globe2,
  Layers,
  ListChecks,
  Shield,
  ShieldAlert,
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

const auditoriasTimeline = [
  { mes: "Jan", concluidas: 22, pendentes: 8 },
  { mes: "Fev", concluidas: 25, pendentes: 7 },
  { mes: "Mar", concluidas: 28, pendentes: 9 },
  { mes: "Abr", concluidas: 30, pendentes: 8 },
  { mes: "Mai", concluidas: 33, pendentes: 7 },
  { mes: "Jun", concluidas: 35, pendentes: 6 },
];

const achadosFinanceiros = [
  { tipo: "ICMS / Sales Tax", total: 14 },
  { tipo: "IVA / VAT", total: 12 },
  { tipo: "Aduaneiro", total: 9 },
  { tipo: "Documental", total: 11 },
  { tipo: "Processo", total: 7 },
];

const trilhasCriticas = [
  { id: "#FA-1305", usuario: "Administrador", acao: "Alteração de alíquota ICMS", data: "2024-11-29 10:25", impacto: "alto", status: "Revisão" },
  { id: "#FA-1302", usuario: "Finance Lead", acao: "Download de relatórios fiscais", data: "2024-11-28 16:40", impacto: "alto", status: "Aprovado" },
  { id: "#FA-1298", usuario: "Auditor Gov", acao: "Consulta a evidências de pagamentos", data: "2024-11-27 09:12", impacto: "medio", status: "Em análise" },
  { id: "#FA-1295", usuario: "Operador Fiscal", acao: "Upload de comprovativos", data: "2024-11-26 14:05", impacto: "baixo", status: "Registrado" },
];

const planosAcao = [
  { id: "PAF-452", area: "Fiscal", responsavel: "Mariana Silva", prazo: "2024-12-12", status: "Em execução", risco: "medio" },
  { id: "PAF-449", area: "Financeiro", responsavel: "Rafael Costa", prazo: "2024-12-08", status: "Pendente", risco: "alto" },
  { id: "PAF-446", area: "Operações", responsavel: "Camila Rocha", prazo: "2024-12-18", status: "Em execução", risco: "medio" },
  { id: "PAF-440", area: "TI/Security", responsavel: "Luís Martins", prazo: "2024-12-20", status: "Concluído", risco: "baixo" },
];

const checklist = [
  { titulo: "Evidências assinadas", status: "ok", detalhe: "Hashes e logs validados" },
  { titulo: "Assinatura digital", status: "ok", detalhe: "Pronta para PDF e CSV" },
  { titulo: "Acesso RBAC", status: "alerta", detalhe: "2 perfis aguardando revisão" },
  { titulo: "Pendências fiscais", status: "alerta", detalhe: "12 itens em SLA 4h" },
  { titulo: "Backup & retenção", status: "ok", detalhe: "Último backup em 29/11" },
];

const statusStyles: Record<string, { label: string; className: string }> = {
  ok: { label: "OK", className: "bg-success/15 text-success border-success/30" },
  alerta: { label: "Alerta", className: "bg-warning/15 text-warning border-warning/30" },
};

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroAuditoria() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Auditoria Financeira</h1>
          <p className="text-muted-foreground">
            Trilhas financeiras, achados críticos e planos de ação para arrecadação, impostos e pagamentos.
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
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="fiscal">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Tipo de auditoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fiscal">Fiscal/Tributária</SelectItem>
                <SelectItem value="pagamentos">Pagamentos</SelectItem>
                <SelectItem value="documental">Documental</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="pendentes">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pendentes">Pendentes</SelectItem>
                <SelectItem value="execucao">Em execução</SelectItem>
                <SelectItem value="concluidas">Concluídas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Auditorias concluídas"
          value="35"
          change="+5 vs período anterior"
          changeType="positive"
          icon={BadgeCheck}
          variant="success"
        />
        <StatCard
          title="Pendências críticas"
          value="12"
          change="SLA 4h para 6 itens"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Planos de ação ativos"
          value="18"
          change="8 em risco médio/alto"
          changeType="neutral"
          icon={ListChecks}
          variant="warning"
        />
        <StatCard
          title="Aderência financeira"
          value="94%"
          change="+1.8% vs mês anterior"
          changeType="positive"
          icon={CheckCircle2}
          variant="default"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Timeline de Auditorias</CardTitle>
            <CardDescription>Concluídas vs pendentes por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={auditoriasTimeline}>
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
                <Line type="monotone" dataKey="concluidas" name="Concluídas" stroke="hsl(var(--primary))" strokeWidth={3} />
                <Line type="monotone" dataKey="pendentes" name="Pendentes" stroke="hsl(var(--warning))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Achados por Tipo</CardTitle>
            <CardDescription>Principais não conformidades financeiras</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={achadosFinanceiros}>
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
                <Legend />
                <Bar dataKey="total" name="Achados" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Trilhas Financeiras Críticas</CardTitle>
          <CardDescription>Ações sensíveis e impacto</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead>Ação</TableHead>
                <TableHead>Data/Hora</TableHead>
                <TableHead>Impacto</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trilhasCriticas.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.usuario}</TableCell>
                  <TableCell>{item.acao}</TableCell>
                  <TableCell>{item.data}</TableCell>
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
                      Analisar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Planos de Ação</CardTitle>
            <CardDescription>Correções derivadas de achados financeiros</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Área</TableHead>
                  <TableHead>Responsável</TableHead>
                  <TableHead>Prazo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Risco</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {planosAcao.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell>{item.area}</TableCell>
                    <TableCell className="font-medium">{item.responsavel}</TableCell>
                    <TableCell>{new Date(item.prazo).toLocaleDateString("pt-PT")}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={riscoStyles[item.risco].className} variant="outline">
                        {riscoStyles[item.risco].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm">Atualizar</Button>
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
              <CardTitle>Checklist de Auditoria</CardTitle>
              <CardDescription>Status operacional para certificações</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <BadgeCheck className="w-4 h-4" />
              Auditor pronto
            </Badge>
          </CardHeader>
          <CardContent className="grid gap-3">
            {checklist.map((item) => (
              <div key={item.titulo} className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
                <div>
                  <p className="font-semibold">{item.titulo}</p>
                  <p className="text-sm text-muted-foreground">{item.detalhe}</p>
                </div>
                <Badge className={statusStyles[item.status].className} variant="outline">
                  {statusStyles[item.status].label}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Arquivamento & Retenção</CardTitle>
            <CardDescription>Logs, relatórios e evidências</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">Retenção fiscal</p>
                  <p className="text-sm text-muted-foreground">5 anos • replicação geográfica</p>
                </div>
              </div>
              <Badge variant="secondary">OK</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <FileSearch className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Acessos sensíveis</p>
                  <p className="text-sm text-muted-foreground">Alertas em tempo real</p>
                </div>
              </div>
              <Badge variant="outline">Monitorado</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Próximas Auditorias</CardTitle>
              <CardDescription>Planejamento e escopo</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Agenda
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>• Auditoria fiscal trimestral • Escopo: ICMS/IVA sensíveis</p>
            <p>• Revisão de pagamentos • Escopo: conciliação e comprovativos</p>
            <p>• Teste de resposta a incidentes • Escopo: fraude e integridade</p>
            <p>• Compliance aduaneiro • Escopo: rotas BR→PT, CN→BR</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
