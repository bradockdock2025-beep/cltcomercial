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
  CreditCard,
  FileCheck,
  Globe2,
  Layers,
  Receipt,
  Shield,
  TimerReset,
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

const pagamentosTrend = [
  { mes: "Jan", confirmados: 820, pendentes: 96 },
  { mes: "Fev", confirmados: 864, pendentes: 92 },
  { mes: "Mar", confirmados: 902, pendentes: 88 },
  { mes: "Abr", confirmados: 948, pendentes: 85 },
  { mes: "Mai", confirmados: 986, pendentes: 82 },
  { mes: "Jun", confirmados: 1012, pendentes: 78 },
];

const pagamentosPorTipo = [
  { tipo: "IVA / VAT", valor: 1.12 },
  { tipo: "ICMS / Sales Tax", valor: 0.94 },
  { tipo: "Aduaneiro", valor: 0.66 },
  { tipo: "ISS / Serviços", valor: 0.34 },
  { tipo: "Outros", valor: 0.18 },
];

const tabelaPagamentos = [
  { empresa: "Atlantic Trade SA", pagamento: "#PAY-9021", valor: "€ 182.400", imposto: "IVA", status: "Pago", data: "2024-12-03" },
  { empresa: "Porto Global", pagamento: "#PAY-9014", valor: "€ 128.900", imposto: "ICMS", status: "Pendente", data: "2024-12-05" },
  { empresa: "LogMed Solutions", pagamento: "#PAY-9008", valor: "€ 94.120", imposto: "Aduaneiro", status: "Pago", data: "2024-12-04" },
  { empresa: "ViaMar Cargo", pagamento: "#PAY-8995", valor: "€ 145.600", imposto: "IVA", status: "Atrasado", data: "2024-12-01" },
  { empresa: "TechParts Intl", pagamento: "#PAY-8988", valor: "€ 78.450", imposto: "ISS", status: "Pago", data: "2024-12-02" },
];

const recibos = [
  { titulo: "Pagamentos confirmados", valor: "4,820", status: "93% concluídos" },
  { titulo: "Recibos emitidos", valor: "4,110", status: "Em dia" },
  { titulo: "Pendentes / atraso", valor: "182", status: "Atenção" },
];

const pendencias = [
  { id: "#PG-120", empresa: "Porto Global", tipo: "ICMS", valor: "€ 62.100", prazo: "4 dias", risco: "medio" },
  { id: "#PG-118", empresa: "ViaMar Cargo", tipo: "Aduaneiro", valor: "€ 44.300", prazo: "2 dias", risco: "alto" },
  { id: "#PG-114", empresa: "Atlantic Trade SA", tipo: "IVA", valor: "€ 29.850", prazo: "5 dias", risco: "baixo" },
  { id: "#PG-111", empresa: "LogMed Solutions", tipo: "ISS", valor: "€ 18.400", prazo: "6 dias", risco: "medio" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const statusStyles: Record<string, { label: string; className: string }> = {
  Pago: { label: "Pago", className: "bg-success/15 text-success border-success/30" },
  Pendente: { label: "Pendente", className: "bg-warning/15 text-warning border-warning/30" },
  Atrasado: { label: "Atrasado", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroPagamentos() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pagamentos</h1>
          <p className="text-muted-foreground">
            Monitoramento de pagamentos, recibos, SLA de confirmação e pendências financeiras.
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
            <Receipt className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="iva">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria de imposto" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="iva">IVA / VAT</SelectItem>
                <SelectItem value="icms">ICMS / Sales Tax</SelectItem>
                <SelectItem value="aduaneiro">Aduaneiro</SelectItem>
                <SelectItem value="iss">ISS / Serviços</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="pagos">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pagos">Pagos</SelectItem>
                <SelectItem value="pendentes">Pendentes</SelectItem>
                <SelectItem value="atrasados">Atrasados</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Pagamentos confirmados"
          value="4,820"
          change="93% concluídos"
          changeType="positive"
          icon={CreditCard}
          variant="success"
        />
        <StatCard
          title="Pendências financeiras"
          value="€ 540K"
          change="12 em SLA 4h"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="SLA médio de confirmação"
          value="6h 10m"
          change="-25m vs semana passada"
          changeType="positive"
          icon={TimerReset}
          variant="default"
        />
        <StatCard
          title="Recibos emitidos"
          value="4,110"
          change="+5.1% vs mês anterior"
          changeType="positive"
          icon={FileCheck}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Evolução de Pagamentos</CardTitle>
            <CardDescription>Confirmados vs pendentes por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={pagamentosTrend}>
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
                <Line type="monotone" dataKey="confirmados" name="Confirmados" stroke="hsl(var(--primary))" strokeWidth={3} />
                <Line type="monotone" dataKey="pendentes" name="Pendentes" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Pagamentos por Categoria de Imposto</CardTitle>
            <CardDescription>Distribuição de valores pagos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={pagamentosPorTipo}>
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
                <Bar dataKey="valor" name="Valor (€ mi)" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Tabela de Pagamentos</CardTitle>
          <CardDescription>Pagamentos por empresa e status</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa pagadora</TableHead>
                <TableHead>Nº do pagamento</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Tipo de imposto</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tabelaPagamentos.map((item) => (
                <TableRow key={item.pagamento}>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell className="font-mono text-sm">{item.pagamento}</TableCell>
                  <TableCell>{item.valor}</TableCell>
                  <TableCell>{item.imposto}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[item.status].className} variant="outline">
                      {statusStyles[item.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(item.data).toLocaleDateString("pt-PT")}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Ver detalhes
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
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Recibos & Comprovantes</CardTitle>
              <CardDescription>Organização e status de emissão</CardDescription>
            </div>
            <Button size="sm">Gerir recibos</Button>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {recibos.map((item) => (
              <div key={item.titulo} className="rounded-lg border bg-muted/40 p-4 space-y-2">
                <p className="font-semibold">{item.titulo}</p>
                <p className="text-2xl font-bold">{item.valor}</p>
                <Badge variant="secondary">{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Pendências de Pagamento</CardTitle>
            <CardDescription>Itens críticos por risco e prazo</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Prazo</TableHead>
                  <TableHead>Risco</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendencias.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell className="font-medium">{item.empresa}</TableCell>
                    <TableCell>{item.tipo}</TableCell>
                    <TableCell>{item.valor}</TableCell>
                    <TableCell>{item.prazo}</TableCell>
                    <TableCell>
                      <Badge className={riscoStyles[item.risco].className} variant="outline">
                        {riscoStyles[item.risco].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">
                        Resolver
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Saúde Financeira de Pagamentos</CardTitle>
          <CardDescription>Indicadores rápidos de governança</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-success" />
              Conciliação bancária
            </p>
            <p className="text-sm text-muted-foreground">100% conciliado nas últimas 24h</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Segurança de pagamentos
            </p>
            <p className="text-sm text-muted-foreground">Autenticação reforçada e revisão manual</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              SLA de confirmação
            </p>
            <p className="text-sm text-muted-foreground">Metas atingidas em 93% das operações</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
