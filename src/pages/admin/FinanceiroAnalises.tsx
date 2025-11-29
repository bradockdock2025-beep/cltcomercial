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
  CalendarClock,
  CheckCircle2,
  DollarSign,
  Globe2,
  Layers,
  LineChart as LineChartIcon,
  PieChart,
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

const receitaPrevistaReal = [
  { mes: "Jan", prevista: 1.8, real: 1.9 },
  { mes: "Fev", prevista: 1.9, real: 2.0 },
  { mes: "Mar", prevista: 2.0, real: 2.1 },
  { mes: "Abr", prevista: 2.1, real: 2.0 },
  { mes: "Mai", prevista: 2.2, real: 2.3 },
  { mes: "Jun", prevista: 2.3, real: 2.45 },
];

const mixReceita = [
  { categoria: "IVA / VAT", valor: 1.22 },
  { categoria: "ICMS / Sales Tax", valor: 0.98 },
  { categoria: "Aduaneiro", valor: 0.72 },
  { categoria: "ISS / Serviços", valor: 0.36 },
  { categoria: "Outros", valor: 0.18 },
];

const elasticidade = [
  { indicador: "Variação de impostos", correlacao: 0.72 },
  { indicador: "Variação de câmbio", correlacao: 0.58 },
  { indicador: "Lead time logístico", correlacao: -0.41 },
  { indicador: "Compliance documental", correlacao: 0.66 },
];

const insights = [
  { titulo: "Arrecadação acima da meta", detalhe: "Real 7% acima do previsto nos últimos 3 meses", tipo: "positivo" },
  { titulo: "Risco concentrado em ICMS", detalhe: "Categorias tecnológicas puxam 60% das pendências", tipo: "alerta" },
  { titulo: "SLA de auditoria em queda", detalhe: "Tempo médio -18% após automação de regras", tipo: "positivo" },
  { titulo: "Sensibilidade ao câmbio", detalhe: "Alta de 0.5% no câmbio impacta +0.3% arrecadação", tipo: "neutro" },
];

const oportunidades = [
  { item: "Segmento Tecnologia", potencial: "€ 420K", acao: "Revisar alíquotas e incentivos", prioridade: "alta" },
  { item: "Rotas BR → PT", potencial: "€ 260K", acao: "Otimizar classificação aduaneira", prioridade: "media" },
  { item: "Compliance documental", potencial: "€ 180K", acao: "Expandir validação automática", prioridade: "media" },
  { item: "Emissões ESG", potencial: "€ 90K", acao: "Benefícios fiscais verdes", prioridade: "baixa" },
];

const prioridadeStyles: Record<string, { label: string; className: string }> = {
  alta: { label: "Alta", className: "bg-destructive/10 text-destructive border-destructive/30" },
  media: { label: "Média", className: "bg-warning/15 text-warning border-warning/30" },
  baixa: { label: "Baixa", className: "bg-success/15 text-success border-success/30" },
};

export default function FinanceiroAnalises() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Análises Financeiras</h1>
          <p className="text-muted-foreground">
            Performance prevista vs real, mix de impostos, sensibilidade e oportunidades fiscais/ESG.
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
            <Shield className="w-4 h-4 text-muted-foreground" />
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
          title="Receita prevista"
          value="€ 12.8M"
          change="+6.2% vs período anterior"
          changeType="positive"
          icon={LineChartIcon}
          variant="default"
        />
        <StatCard
          title="Receita real"
          value="€ 13.1M"
          change="+8.1% vs período anterior"
          changeType="positive"
          icon={DollarSign}
          variant="success"
        />
        <StatCard
          title="Desvio vs previsto"
          value="+€ 0.3M"
          change="Superávit de 2.3%"
          changeType="positive"
          icon={TrendingUp}
          variant="warning"
        />
        <StatCard
          title="Risco fiscal"
          value="Médio"
          change="12 alertas críticos"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Receita Prevista vs Real</CardTitle>
            <CardDescription>Comparação mensal em milhões de euros</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={receitaPrevistaReal}>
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
                <Line type="monotone" dataKey="prevista" name="Prevista" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="real" name="Real" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Mix de Receita por Imposto</CardTitle>
            <CardDescription>Distribuição do valor arrecadado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={mixReceita}>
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
                <Bar dataKey="valor" name="Valor (€ mi)" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Elasticidade e Sensibilidade</CardTitle>
          <CardDescription>Correlação de indicadores com arrecadação</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Indicador</TableHead>
                <TableHead>Correlação</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {elasticidade.map((item) => (
                <TableRow key={item.indicador}>
                  <TableCell className="font-medium">{item.indicador}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.correlacao.toFixed(2)}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Explorar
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
            <CardTitle>Insights Automáticos</CardTitle>
            <CardDescription>Alertas e achados financeiros</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {insights.map((item) => (
              <div
                key={item.titulo}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-3"
              >
                <div>
                  <p className="font-semibold">{item.titulo}</p>
                  <p className="text-sm text-muted-foreground">{item.detalhe}</p>
                </div>
                <Badge variant={item.tipo === "positivo" ? "secondary" : item.tipo === "alerta" ? "outline" : "secondary"}>
                  {item.tipo === "positivo" ? "Positivo" : item.tipo === "alerta" ? "Alerta" : "Neutro"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Oportunidades Fiscais & ESG</CardTitle>
              <CardDescription>Potencial de otimização</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <PieChart className="w-4 h-4" />
              Priorizado
            </Badge>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Potencial</TableHead>
                  <TableHead>Ação</TableHead>
                  <TableHead>Prioridade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {oportunidades.map((item) => (
                  <TableRow key={item.item}>
                    <TableCell className="font-medium">{item.item}</TableCell>
                    <TableCell>{item.potencial}</TableCell>
                    <TableCell>{item.acao}</TableCell>
                    <TableCell>
                      <Badge className={prioridadeStyles[item.prioridade].className} variant="outline">
                        {prioridadeStyles[item.prioridade].label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
