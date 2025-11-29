import { ShoppingCart, TrendingUp, Clock, FileCheck, Users, Package } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const transactionVolume = [
  { day: "01", transacoes: 245, ticketMedio: 1250, aprovadas: 238, pendentes: 7 },
  { day: "02", transacoes: 312, ticketMedio: 1310, aprovadas: 305, pendentes: 7 },
  { day: "03", transacoes: 289, ticketMedio: 1280, aprovadas: 282, pendentes: 7 },
  { day: "04", transacoes: 356, ticketMedio: 1340, aprovadas: 348, pendentes: 8 },
  { day: "05", transacoes: 421, ticketMedio: 1390, aprovadas: 412, pendentes: 9 },
  { day: "06", transacoes: 398, ticketMedio: 1360, aprovadas: 389, pendentes: 9 },
  { day: "07", transacoes: 445, ticketMedio: 1420, aprovadas: 435, pendentes: 10 },
];

const operationalMetrics = [
  { metric: "Tempo Médio de Processamento", valor: "2.3h", variacao: -8.5, status: "positive" },
  { metric: "Taxa de Aprovação Automática", valor: "87.2%", variacao: 3.2, status: "positive" },
  { metric: "Documentação Completa (1ª tentativa)", valor: "92.5%", variacao: 1.8, status: "positive" },
  { metric: "Tempo de Resposta Médio", valor: "15min", variacao: -12.3, status: "positive" },
  { metric: "Eficiência Operacional", valor: "94.8%", variacao: 2.1, status: "positive" },
];

const pendingApprovals = [
  { id: "APR-2341", tipo: "Transação Alto Valor", empresa: "Global Trade SA", valor: "€285,000", aguardando: "1h 23min", prioridade: "alta" },
  { id: "APR-2340", tipo: "Documentação Adicional", empresa: "Tech Import Ltd", valor: "€145,000", aguardando: "2h 15min", prioridade: "média" },
  { id: "APR-2338", tipo: "Verificação Fiscal", empresa: "Logistics Pro", valor: "€98,500", aguardando: "3h 42min", prioridade: "média" },
  { id: "APR-2335", tipo: "Conformidade Pendente", empresa: "Express Cargo", valor: "€76,200", aguardando: "4h 18min", prioridade: "baixa" },
  { id: "APR-2332", tipo: "Análise de Risco", empresa: "Trading Solutions", valor: "€62,800", aguardando: "5h 55min", prioridade: "alta" },
];

const criticalLogs = [
  { timestamp: "2024-12-10 14:32", usuario: "admin@sistema.gov", acao: "Alteração de Taxa Fiscal", modulo: "Configurações", severidade: "alta" },
  { timestamp: "2024-12-10 13:15", usuario: "fiscal@sistema.gov", acao: "Aprovação de Transação Bloqueada", modulo: "Riscos", severidade: "média" },
  { timestamp: "2024-12-10 11:48", usuario: "admin@sistema.gov", acao: "Modificação de Limite Operacional", modulo: "Empresas", severidade: "alta" },
  { timestamp: "2024-12-10 10:22", usuario: "operador@sistema.gov", acao: "Liberação Manual de Embarque", modulo: "Logística", severidade: "média" },
  { timestamp: "2024-12-09 16:45", usuario: "admin@sistema.gov", acao: "Atualização de Política de Compliance", modulo: "Auditoria", severidade: "alta" },
];

const ticketMedioTrend = [
  { month: "Jul", ticketMedio: 1180, transacoes: 3245 },
  { month: "Ago", ticketMedio: 1225, transacoes: 3512 },
  { month: "Set", ticketMedio: 1265, transacoes: 3689 },
  { month: "Out", ticketMedio: 1310, transacoes: 3856 },
  { month: "Nov", ticketMedio: 1345, transacoes: 4021 },
  { month: "Dez", ticketMedio: 1380, transacoes: 4245 },
];

const DecisaoOperacional = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Decisão Operacional</h1>
        <p className="text-muted-foreground mt-2">
          Indicadores de volume, ticket médio, logs críticos e pendentes de aprovação
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Volume de Transações"
          value="18,456"
          change="+8.2% vs mês anterior"
          changeType="positive"
          icon={ShoppingCart}
          variant="default"
        />
        <StatCard
          title="Ticket Médio"
          value="€1,328"
          change="+3.1% vs mês anterior"
          changeType="positive"
          icon={TrendingUp}
          variant="success"
        />
        <StatCard
          title="Pendentes de Aprovação"
          value="47"
          change="Requer atenção"
          changeType="neutral"
          icon={FileCheck}
          variant="warning"
        />
        <StatCard
          title="Tempo Médio Processamento"
          value="2.3h"
          change="-8.5% vs mês anterior"
          changeType="positive"
          icon={Clock}
          variant="default"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Volume de Transações e Status (Últimos 7 Dias)</CardTitle>
            <CardDescription>Distribuição diária de transações aprovadas e pendentes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={transactionVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="aprovadas" fill="hsl(var(--success))" name="Aprovadas" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pendentes" fill="hsl(var(--warning))" name="Pendentes" radius={[4, 4, 0, 0]} />
                <Line
                  type="monotone"
                  dataKey="transacoes"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  name="Total de Transações"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Métricas Operacionais</CardTitle>
            <CardDescription>Indicadores de eficiência</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {operationalMetrics.map((metric) => (
                <div key={metric.metric} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">{metric.metric}</span>
                    <span
                      className={`text-xs font-bold ${
                        metric.status === "positive" ? "text-success" : "text-destructive"
                      }`}
                    >
                      {metric.variacao > 0 ? "+" : ""}
                      {metric.variacao}%
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-foreground">{metric.valor}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ticket Médio Trend */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Evolução do Ticket Médio (Semestral)</CardTitle>
          <CardDescription>Correlação entre ticket médio e volume de transações</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={ticketMedioTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="transacoes"
                fill="hsl(var(--muted))"
                stroke="hsl(var(--muted-foreground))"
                fillOpacity={0.3}
                name="Transações"
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="ticketMedio"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                name="Ticket Médio (€)"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pendentes de Aprovação</CardTitle>
                <CardDescription>Transações aguardando revisão manual</CardDescription>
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
                  <TableHead>Tipo</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Aguardando</TableHead>
                  <TableHead>Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingApprovals.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-xs">{item.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{item.tipo}</p>
                        <p className="text-xs text-muted-foreground">{item.empresa}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">{item.valor}</TableCell>
                    <TableCell>
                      <Badge variant={item.prioridade === "alta" ? "destructive" : "secondary"}>
                        {item.aguardando}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        Revisar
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
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Logs de Alterações Críticas</CardTitle>
                <CardDescription>Histórico de ações administrativas sensíveis</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                Ver Todos
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {criticalLogs.map((log, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      log.severidade === "alta" ? "bg-destructive" : "bg-warning"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-sm text-foreground">{log.acao}</p>
                      <Badge variant={log.severidade === "alta" ? "destructive" : "secondary"} className="text-xs">
                        {log.severidade}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {log.usuario} • {log.modulo}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DecisaoOperacional;
