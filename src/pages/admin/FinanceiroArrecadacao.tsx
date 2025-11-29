import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  Banknote,
  BarChart3,
  Building2,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Layers,
  PiggyBank,
  Receipt,
  Shield,
  TrendingUp,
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

const arrecadacaoMensal = [
  { mes: "Jan", arrecadacao: 1.8, impostos: 0.42 },
  { mes: "Fev", arrecadacao: 1.9, impostos: 0.45 },
  { mes: "Mar", arrecadacao: 2.1, impostos: 0.49 },
  { mes: "Abr", arrecadacao: 2.0, impostos: 0.47 },
  { mes: "Mai", arrecadacao: 2.2, impostos: 0.51 },
  { mes: "Jun", arrecadacao: 2.4, impostos: 0.56 },
];

const impostosPorCategoria = [
  { categoria: "IVA / VAT", valor: 1.25 },
  { categoria: "ICMS / Sales Tax", valor: 0.92 },
  { categoria: "Aduaneiro", valor: 0.66 },
  { categoria: "ISS / Serviços", valor: 0.33 },
  { categoria: "Outros", valor: 0.18 },
];

const arrecadacaoEmpresas = [
  { empresa: "Atlantic Trade SA", arrecadacao: "€ 2.4M", impostos: "€ 610K", variacao: "+8.2%" },
  { empresa: "Porto Global", arrecadacao: "€ 1.9M", impostos: "€ 485K", variacao: "+6.5%" },
  { empresa: "LogMed Solutions", arrecadacao: "€ 1.6M", impostos: "€ 420K", variacao: "+5.4%" },
  { empresa: "ViaMar Cargo", arrecadacao: "€ 1.4M", impostos: "€ 375K", variacao: "+4.9%" },
  { empresa: "TechParts Intl", arrecadacao: "€ 1.1M", impostos: "€ 295K", variacao: "+7.1%" },
];

const pendencias = [
  { id: "#AR-119", empresa: "Porto Global", tipo: "ICMS", valor: "€ 82.100", prazo: "4 dias", risco: "medio" },
  { id: "#AR-117", empresa: "ViaMar Cargo", tipo: "Aduaneiro", valor: "€ 54.300", prazo: "2 dias", risco: "alto" },
  { id: "#AR-115", empresa: "Atlantic Trade SA", tipo: "IVA", valor: "€ 39.850", prazo: "5 dias", risco: "baixo" },
  { id: "#AR-111", empresa: "LogMed Solutions", tipo: "ISS", valor: "€ 21.400", prazo: "6 dias", risco: "medio" },
];

const riscosStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function FinanceiroArrecadacao() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Arrecadação & Impostos</h1>
          <p className="text-muted-foreground">
            Evolução da arrecadação, impostos recolhidos, pendências e distribuição por categorias fiscais.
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
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Em risco</SelectItem>
                <SelectItem value="conformes">Conformes</SelectItem>
                <SelectItem value="pendencias">Pendências</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Arrecadação total"
          value="€ 12.4M"
          change="+8.6% vs período anterior"
          changeType="positive"
          icon={Banknote}
          variant="default"
        />
        <StatCard
          title="Impostos recolhidos"
          value="€ 3.1M"
          change="+6.4% vs período anterior"
          changeType="positive"
          icon={Receipt}
          variant="success"
        />
        <StatCard
          title="Pendências de arrecadação"
          value="€ 540K"
          change="12 itens em SLA 4h"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Ticket médio por empresa"
          value="€ 186K"
          change="Top 10 empresas"
          changeType="neutral"
          icon={Building2}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução da Arrecadação Mensal</CardTitle>
            <CardDescription>Arrecadação e impostos recolhidos</CardDescription>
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
                <Line type="monotone" dataKey="arrecadacao" name="Arrecadação (€ mi)" stroke="hsl(var(--primary))" strokeWidth={3} />
                <Line type="monotone" dataKey="impostos" name="Impostos (€ mi)" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Impostos por Categoria</CardTitle>
            <CardDescription>Distribuição de impostos recolhidos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={impostosPorCategoria}>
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
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Arrecadação por Empresa</CardTitle>
            <CardDescription>Top contribuintes do período</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Crescimento consistente
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {arrecadacaoEmpresas.map((item) => (
            <div
              key={item.empresa}
              className="flex items-center justify-between rounded-lg border bg-muted/40 p-4"
            >
              <div>
                <p className="font-semibold">{item.empresa}</p>
                <p className="text-sm text-muted-foreground">Arrecadação {item.arrecadacao}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary">{item.impostos}</Badge>
                <Badge variant="outline">{item.variacao}</Badge>
                <Button size="sm" variant="outline">
                  Acessar Perfil Financeiro
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pendências de Arrecadação</CardTitle>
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
                    <Badge className={riscosStyles[item.risco].className} variant="outline">
                      {riscosStyles[item.risco].label}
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
  );
}
