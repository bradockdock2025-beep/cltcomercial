import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { DollarSign, Truck, Shield, TrendingUp } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const evolucaoPagamentos = [
  { mes: "Jan", comissoes: 185000, transporte: 245000, seguros: 128000 },
  { mes: "Fev", comissoes: 198000, transporte: 262000, seguros: 135000 },
  { mes: "Mar", comissoes: 212000, transporte: 278000, seguros: 142000 },
  { mes: "Abr", comissoes: 225000, transporte: 295000, seguros: 158000 },
  { mes: "Mai", comissoes: 238000, transporte: 312000, seguros: 165000 },
  { mes: "Jun", comissoes: 252000, transporte: 328000, seguros: 172000 },
];

const taxasPorOperador = [
  { operador: "LogiTrans Global", comissoes: 485000, transporte: 1250000, seguros: 325000, total: 2060000 },
  { operador: "CargoMaster Intl", comissoes: 398000, transporte: 1080000, seguros: 285000, total: 1763000 },
  { operador: "ExpressFreight", comissoes: 356000, transporte: 920000, seguros: 242000, total: 1518000 },
  { operador: "GlobalShip Services", comissoes: 298000, transporte: 785000, seguros: 198000, total: 1281000 },
  { operador: "OceanLink Logistics", comissoes: 265000, transporte: 695000, seguros: 175000, total: 1135000 },
];

const detalhamentoPagamentos = [
  { tipo: "Comissão Plataforma", percentual: 2.5, baseCalculo: "Valor FOB", receitaMensal: 252000 },
  { tipo: "Taxa Transporte", percentual: 3.8, baseCalculo: "Valor CIF", receitaMensal: 328000 },
  { tipo: "Seguro Obrigatório", percentual: 1.5, baseCalculo: "Valor Mercadoria", receitaMensal: 172000 },
  { tipo: "Taxa Administrativa", percentual: 0.5, baseCalculo: "Valor Total", receitaMensal: 45000 },
];

const statusPagamentos = [
  { id: "PAG-2024-001", operador: "LogiTrans Global", valor: 125000, tipo: "Comissões", status: "pago", data: "2024-06-15" },
  { id: "PAG-2024-002", operador: "CargoMaster Intl", valor: 98000, tipo: "Transporte", status: "pendente", data: "2024-06-20" },
  { id: "PAG-2024-003", operador: "ExpressFreight", valor: 75000, tipo: "Seguros", status: "pago", data: "2024-06-18" },
  { id: "PAG-2024-004", operador: "GlobalShip Services", valor: 52000, tipo: "Comissões", status: "processando", data: "2024-06-22" },
  { id: "PAG-2024-005", operador: "OceanLink Logistics", valor: 68000, tipo: "Transporte", status: "pago", data: "2024-06-17" },
];

export default function PagamentosTaxas() {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pago: "default",
      pendente: "destructive",
      processando: "secondary",
    };
    return (
      <Badge variant={variants[status] || "outline"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pagamentos e Taxas</h1>
          <p className="text-muted-foreground">
            Gestão de comissões, taxas de transporte e seguros obrigatórios
          </p>
        </div>
        <DashboardFilters />
      </div>

      {/* KPIs Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Comissões da Plataforma"
          value="€ 252K"
          change="+5.9% vs mês anterior"
          changeType="positive"
          icon={DollarSign}
          variant="success"
        />
        <StatCard
          title="Receita de Transporte"
          value="€ 328K"
          change="+5.1% vs mês anterior"
          changeType="positive"
          icon={Truck}
          variant="default"
        />
        <StatCard
          title="Seguros Obrigatórios"
          value="€ 172K"
          change="+4.1% vs mês anterior"
          changeType="positive"
          icon={Shield}
          variant="default"
        />
        <StatCard
          title="Receita Total Mensal"
          value="€ 752K"
          change="+5.2% vs mês anterior"
          changeType="positive"
          icon={TrendingUp}
          variant="success"
        />
      </div>

      {/* Gráficos */}
      <Card>
        <CardHeader>
          <CardTitle>Evolução de Pagamentos (6 meses)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={evolucaoPagamentos}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="comissoes"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                name="Comissões"
              />
              <Line
                type="monotone"
                dataKey="transporte"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                name="Transporte"
              />
              <Line
                type="monotone"
                dataKey="seguros"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                name="Seguros"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Taxas por Operador */}
      <Card>
        <CardHeader>
          <CardTitle>Top Operadores por Receita de Taxas</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={taxasPorOperador}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="operador" stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Bar dataKey="comissoes" stackId="a" fill="hsl(var(--chart-1))" name="Comissões" radius={[0, 0, 0, 0]} />
              <Bar dataKey="transporte" stackId="a" fill="hsl(var(--chart-2))" name="Transporte" radius={[0, 0, 0, 0]} />
              <Bar dataKey="seguros" stackId="a" fill="hsl(var(--chart-3))" name="Seguros" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Tabela de Detalhamento */}
      <Card>
        <CardHeader>
          <CardTitle>Detalhamento de Taxas e Percentuais</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo de Taxa</TableHead>
                <TableHead className="text-right">Percentual (%)</TableHead>
                <TableHead>Base de Cálculo</TableHead>
                <TableHead className="text-right">Receita Mensal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {detalhamentoPagamentos.map((item) => (
                <TableRow key={item.tipo}>
                  <TableCell className="font-medium">{item.tipo}</TableCell>
                  <TableCell className="text-right">{item.percentual}%</TableCell>
                  <TableCell>{item.baseCalculo}</TableCell>
                  <TableCell className="text-right">€ {item.receitaMensal.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Status de Pagamentos */}
      <Card>
        <CardHeader>
          <CardTitle>Status de Pagamentos Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Operador</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {statusPagamentos.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.operador}</TableCell>
                  <TableCell>{item.tipo}</TableCell>
                  <TableCell className="text-right">€ {item.valor.toLocaleString()}</TableCell>
                  <TableCell>{new Date(item.data).toLocaleDateString('pt-PT')}</TableCell>
                  <TableCell className="text-right">{getStatusBadge(item.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
