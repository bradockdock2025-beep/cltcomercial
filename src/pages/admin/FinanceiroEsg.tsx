import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  Banknote,
  BarChart3,
  Building2,
  CalendarClock,
  CheckCircle2,
  FileBarChart,
  FileText,
  Globe2,
  Leaf,
  Receipt,
  Shield,
  ShoppingBag,
  ShoppingCart,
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

const kpiData = {
  arrecadacao: "€ 12.4M",
  impostos: "€ 3.1M",
  pagamentos: "4,820",
  pendencias: "€ 540K",
  receitaEmpresa: "€ 186K",
  esg: "A-",
};

const arrecadacaoMensal = [
  { mes: "Jan", atual: 1.8, anterior: 1.6 },
  { mes: "Fev", atual: 1.9, anterior: 1.7 },
  { mes: "Mar", atual: 2.1, anterior: 1.8 },
  { mes: "Abr", atual: 2.0, anterior: 1.9 },
  { mes: "Mai", atual: 2.2, anterior: 2.0 },
  { mes: "Jun", atual: 2.4, anterior: 2.1 },
];

const impostosCategorias = [
  { categoria: "IVA / VAT", valor: 1.2 },
  { categoria: "ICMS / Sales Tax", valor: 0.9 },
  { categoria: "Aduaneiro", valor: 0.6 },
  { categoria: "ISS", valor: 0.3 },
  { categoria: "Outros", valor: 0.1 },
];

const tabelaPagamentos = [
  { empresa: "Atlantic Trade SA", pagamento: "#PAY-8812", valor: "€ 182.400", imposto: "IVA", status: "Pago", data: "2024-12-02" },
  { empresa: "Porto Global", pagamento: "#PAY-8805", valor: "€ 128.900", imposto: "ICMS", status: "Pendente", data: "2024-12-04" },
  { empresa: "LogMed Solutions", pagamento: "#PAY-8799", valor: "€ 94.120", imposto: "Aduaneiro", status: "Pago", data: "2024-12-03" },
  { empresa: "ViaMar Cargo", pagamento: "#PAY-8788", valor: "€ 145.600", imposto: "IVA", status: "Atrasado", data: "2024-11-30" },
  { empresa: "TechParts Intl", pagamento: "#PAY-8777", valor: "€ 78.450", imposto: "ISS", status: "Pago", data: "2024-12-01" },
];

const empresasFinanceiro = [
  { empresa: "Atlantic Trade SA", arrecadacao: "€ 2.4M", score: "A", tendencia: "up" },
  { empresa: "Porto Global", arrecadacao: "€ 1.9M", score: "B", tendencia: "down" },
  { empresa: "LogMed Solutions", arrecadacao: "€ 1.6M", score: "A-", tendencia: "up" },
  { empresa: "ViaMar Cargo", arrecadacao: "€ 1.4M", score: "B", tendencia: "down" },
  { empresa: "TechParts Intl", arrecadacao: "€ 1.1M", score: "A", tendencia: "up" },
];

const faturas = [
  { titulo: "Faturas emitidas", valor: "742", status: "Ativo" },
  { titulo: "Comprovativos anexados", valor: "689", status: "OK" },
  { titulo: "Pendências de validação", valor: "42", status: "Atenção" },
];

const esgCards = [
  {
    titulo: "Ambiental (E)",
    score: "A-",
    cor: "bg-success/15 text-success border-success/30",
    dados: ["Emissões por transporte: -6% YoY", "Conformidade ambiental: 94%"],
  },
  {
    titulo: "Social (S)",
    score: "B+",
    cor: "bg-warning/15 text-warning border-warning/30",
    dados: ["Emprego local: 38%", "Segurança operacional: 92%"],
  },
  {
    titulo: "Governança (G)",
    score: "A",
    cor: "bg-success/15 text-success border-success/30",
    dados: ["Transparência de relatórios: 97%", "Conformidade fiscal: 95%"],
  },
];

const auditoriaFinanceira = [
  { titulo: "Logs de auditoria financeira", descricao: "Eventos críticos registrados", icon: FileText },
  { titulo: "Histórico de alterações de taxas", descricao: "Mudanças de alíquotas e impostos", icon: Receipt },
  { titulo: "Relatórios de arrecadação", descricao: "PDF e XLSX prontos", icon: FileBarChart },
  { titulo: "Ações críticas registradas", descricao: "Acesso, bloqueios e aprovações", icon: Shield },
];

const relatoriosFinanceiros = [
  { titulo: "Relatório Mensal de Arrecadação", tipo: "PDF" },
  { titulo: "Relatório ESG", tipo: "PDF" },
  { titulo: "Relatório de Pendências Financeiras", tipo: "XLSX" },
];

const statusStyles: Record<string, { label: string; className: string }> = {
  Pago: { label: "Pago", className: "bg-success/15 text-success border-success/30" },
  Pendente: { label: "Pendente", className: "bg-warning/15 text-warning border-warning/30" },
  Atrasado: { label: "Atrasado", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroEsg() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Painel Financeiro — Administração Fiscal & ESG</h1>
          <p className="text-muted-foreground">
            Monitoramento da arrecadação, pagamentos, impostos, receitas e indicadores ESG do corredor.
          </p>
        </div>

        <div className="grid gap-3 bg-card border rounded-xl shadow-card p-4 md:grid-cols-2 lg:grid-cols-5">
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
                <SelectItem value="adu">Aduaneiro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="pagos">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de pagamento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pagos">Pagos</SelectItem>
                <SelectItem value="pendentes">Pendentes</SelectItem>
                <SelectItem value="atrasados">Atrasados</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="todos">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Indicador ESG" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="ambiental">Ambiental</SelectItem>
                <SelectItem value="social">Social</SelectItem>
                <SelectItem value="governanca">Governança</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Arrecadação Total no Período"
          value={kpiData.arrecadacao}
          change="+8.6% vs período anterior"
          changeType="positive"
          icon={Banknote}
          variant="default"
        />
        <StatCard
          title="Impostos Recolhidos"
          value={kpiData.impostos}
          change="+6.4% vs período anterior"
          changeType="positive"
          icon={Receipt}
          variant="success"
        />
        <StatCard
          title="Pagamentos Confirmados"
          value={kpiData.pagamentos}
          change="93% concluídos"
          changeType="positive"
          icon={ShoppingBag}
          variant="default"
        />
        <StatCard
          title="Pendências Financeiras"
          value={kpiData.pendencias}
          change="12 alertas"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Receita por Empresa (média)"
          value={kpiData.receitaEmpresa}
          change="Top 10 empresas"
          changeType="neutral"
          icon={Building2}
          variant="warning"
        />
        <StatCard
          title="Indicador ESG Global"
          value={kpiData.esg}
          change="Ambiental 94% • Gov 95%"
          changeType="positive"
          icon={BarChart3}
          variant="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Evolução da Arrecadação Mensal</CardTitle>
            <CardDescription>Comparação mês atual vs mês anterior</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={arrecadacaoMensal}>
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
                <Line type="monotone" dataKey="anterior" name="Mês anterior" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="atual" name="Mês atual" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Impostos Recolhidos por Categoria</CardTitle>
            <CardDescription>Valores por tipo de imposto</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={impostosCategorias}>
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
          <CardTitle>Tabela de Pagamentos</CardTitle>
          <CardDescription>Pagamentos por empresa e status</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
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
              <CardTitle>Faturas & Comprovantes</CardTitle>
              <CardDescription>Organização de faturação e anexos</CardDescription>
            </div>
            <Button size="sm">Gerir Faturas</Button>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {faturas.map((item) => (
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
            <CardTitle>Visão Financeira por Empresa</CardTitle>
            <CardDescription>Top empresas por arrecadação</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {empresasFinanceiro.map((item) => (
              <div
                key={item.empresa}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-4"
              >
                <div>
                  <p className="font-semibold">{item.empresa}</p>
                  <p className="text-sm text-muted-foreground">{item.arrecadacao}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{item.score}</Badge>
                  <Badge variant="outline">
                    {item.tendencia === "up" ? "↑ Tendência" : "↓ Tendência"}
                  </Badge>
                  <Button size="sm" variant="outline">
                    Acessar Perfil Financeiro
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Indicadores ESG</CardTitle>
          <CardDescription>Scores e métricas ambientais, sociais e de governança</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {esgCards.map((card) => (
            <div key={card.titulo} className="rounded-lg border bg-muted/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{card.titulo}</p>
                <Badge className={card.cor} variant="outline">
                  {card.score}
                </Badge>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1">
                {card.dados.map((dado) => (
                  <li key={dado}>• {dado}</li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Auditoria Financeira</CardTitle>
            <CardDescription>Registos e controles críticos</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {auditoriaFinanceira.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="flex flex-col gap-2 rounded-lg border bg-muted/40 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.titulo}</p>
                      <p className="text-sm text-muted-foreground">{item.descricao}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Acessar
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Relatórios Financeiros</CardTitle>
            <CardDescription>PDF e exportações para autoridades</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {relatoriosFinanceiros.map((item) => (
              <div key={item.titulo} className="rounded-lg border bg-muted/40 p-4 space-y-2">
                <p className="font-semibold">{item.titulo}</p>
                <Badge variant="outline">{item.tipo}</Badge>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">
                    Gerar PDF
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    Exportar dados
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
