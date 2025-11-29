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
  FileCheck,
  FileSpreadsheet,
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

const faturacaoTrend = [
  { mes: "Jan", emitidas: 720, validadas: 684 },
  { mes: "Fev", emitidas: 742, validadas: 705 },
  { mes: "Mar", emitidas: 776, validadas: 732 },
  { mes: "Abr", emitidas: 802, validadas: 756 },
  { mes: "Mai", emitidas: 829, validadas: 781 },
  { mes: "Jun", emitidas: 846, validadas: 794 },
];

const faturasPorCategoria = [
  { categoria: "IVA / VAT", total: 1.12 },
  { categoria: "ICMS / Sales Tax", total: 0.94 },
  { categoria: "Aduaneiro", total: 0.66 },
  { categoria: "ISS / Serviços", total: 0.34 },
  { categoria: "Outros", total: 0.18 },
];

const tabelaFaturas = [
  { empresa: "Atlantic Trade SA", fatura: "#FT-9021", valor: "€ 182.400", imposto: "IVA", status: "Validada", emissao: "2024-12-03", vencimento: "2024-12-18" },
  { empresa: "Porto Global", fatura: "#FT-9014", valor: "€ 128.900", imposto: "ICMS", status: "Pendente", emissao: "2024-12-05", vencimento: "2024-12-20" },
  { empresa: "LogMed Solutions", fatura: "#FT-9008", valor: "€ 94.120", imposto: "Aduaneiro", status: "Validada", emissao: "2024-12-04", vencimento: "2024-12-19" },
  { empresa: "ViaMar Cargo", fatura: "#FT-8995", valor: "€ 145.600", imposto: "IVA", status: "Atrasada", emissao: "2024-12-01", vencimento: "2024-12-15" },
  { empresa: "TechParts Intl", fatura: "#FT-8988", valor: "€ 78.450", imposto: "ISS", status: "Validada", emissao: "2024-12-02", vencimento: "2024-12-17" },
];

const comprovantes = [
  { titulo: "Faturas emitidas", valor: "846", status: "Atualizado" },
  { titulo: "Comprovativos anexados", valor: "792", status: "93% anexados" },
  { titulo: "Pendências de validação", valor: "54", status: "Revisão manual" },
];

const pendencias = [
  { id: "#FT-PD-120", empresa: "Porto Global", tipo: "ICMS", valor: "€ 62.100", prazo: "4 dias", risco: "medio" },
  { id: "#FT-PD-118", empresa: "ViaMar Cargo", tipo: "Aduaneiro", valor: "€ 44.300", prazo: "2 dias", risco: "alto" },
  { id: "#FT-PD-114", empresa: "Atlantic Trade SA", tipo: "IVA", valor: "€ 29.850", prazo: "5 dias", risco: "baixo" },
  { id: "#FT-PD-111", empresa: "LogMed Solutions", tipo: "ISS", valor: "€ 18.400", prazo: "6 dias", risco: "medio" },
];

const statusStyles: Record<string, { label: string; className: string }> = {
  Validada: { label: "Validada", className: "bg-success/15 text-success border-success/30" },
  Pendente: { label: "Pendente", className: "bg-warning/15 text-warning border-warning/30" },
  Atrasada: { label: "Atrasada", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroFaturas() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Faturas & Comprovativos</h1>
          <p className="text-muted-foreground">
            Emissão, validação e organização de faturas, comprovantes e pendências financeiras.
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
            <Select defaultValue="validas">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="validas">Validadas</SelectItem>
                <SelectItem value="pendentes">Pendentes</SelectItem>
                <SelectItem value="atrasadas">Atrasadas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Faturas emitidas"
          value="846"
          change="+5.1% vs mês anterior"
          changeType="positive"
          icon={FileSpreadsheet}
          variant="default"
        />
        <StatCard
          title="Comprovativos anexados"
          value="792"
          change="93% anexados"
          changeType="positive"
          icon={FileCheck}
          variant="success"
        />
        <StatCard
          title="Pendências de validação"
          value="54"
          change="12 em SLA 4h"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="SLA médio de validação"
          value="6h 10m"
          change="-25m vs semana passada"
          changeType="positive"
          icon={TimerReset}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Evolução de Faturas</CardTitle>
            <CardDescription>Emitidas vs validadas por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={faturacaoTrend}>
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
                <Line type="monotone" dataKey="emitidas" name="Emitidas" stroke="hsl(var(--primary))" strokeWidth={3} />
                <Line type="monotone" dataKey="validadas" name="Validadas" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Faturas por Categoria de Imposto</CardTitle>
            <CardDescription>Distribuição de valores emitidos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={faturasPorCategoria}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="categoria" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="total" name="Valor (€ mi)" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Tabela de Faturas</CardTitle>
          <CardDescription>Detalhamento por empresa e status</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>Nº da fatura</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Tipo de imposto</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Emissão</TableHead>
                <TableHead>Vencimento</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tabelaFaturas.map((item) => (
                <TableRow key={item.fatura}>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell className="font-mono text-sm">{item.fatura}</TableCell>
                  <TableCell>{item.valor}</TableCell>
                  <TableCell>{item.imposto}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[item.status].className} variant="outline">
                      {statusStyles[item.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(item.emissao).toLocaleDateString("pt-PT")}</TableCell>
                  <TableCell>{new Date(item.vencimento).toLocaleDateString("pt-PT")}</TableCell>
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
              <CardTitle>Comprovativos</CardTitle>
              <CardDescription>Status de anexos e evidências</CardDescription>
            </div>
            <Button size="sm">Gerir comprovativos</Button>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {comprovantes.map((item) => (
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
            <CardTitle>Pendências de Validação</CardTitle>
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
          <CardTitle>Integridade e Governança</CardTitle>
          <CardDescription>Indicadores rápidos de controle</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-success" />
              Validação automática
            </p>
            <p className="text-sm text-muted-foreground">Cross-check com regras fiscais ativas</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Evidências assinadas
            </p>
            <p className="text-sm text-muted-foreground">Hashes e trilhas para auditoria</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              SLA de validação
            </p>
            <p className="text-sm text-muted-foreground">Metas atingidas em 92% das faturas</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
