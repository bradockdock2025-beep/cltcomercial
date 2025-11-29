import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { DollarSign, TrendingUp, Globe, Package } from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const receitaPorMes = [
  { mes: "Jan", receita: 2850000, previsao: 2500000 },
  { mes: "Fev", receita: 3200000, previsao: 2700000 },
  { mes: "Mar", receita: 2980000, previsao: 2800000 },
  { mes: "Abr", receita: 3450000, previsao: 3000000 },
  { mes: "Mai", receita: 3680000, previsao: 3200000 },
  { mes: "Jun", receita: 3920000, previsao: 3400000 },
];

const receitaPorCategoria = [
  { categoria: "Impostos de Importação", valor: 8500000, percentual: 42 },
  { categoria: "Taxas Alfandegárias", valor: 5200000, percentual: 26 },
  { categoria: "IVA", valor: 4100000, percentual: 20 },
  { categoria: "Taxas de Transporte", valor: 1800000, percentual: 9 },
  { categoria: "Outros", valor: 600000, percentual: 3 },
];

const receitaPorPais = [
  { pais: "Angola", receita: 6800000, variacao: 15.2 },
  { pais: "Moçambique", receita: 4500000, variacao: 12.8 },
  { pais: "Portugal", receita: 3200000, variacao: 8.5 },
  { pais: "Brasil", receita: 2800000, variacao: -3.2 },
  { pais: "Cabo Verde", receita: 1900000, variacao: 22.4 },
];

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

export default function ReceitaFiscal() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Receita Fiscal</h1>
          <p className="text-muted-foreground">
            Análise detalhada da receita fiscal por categoria, país e período
          </p>
        </div>
        <DashboardFilters />
      </div>

      {/* KPIs Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Receita Fiscal Total"
          value="€ 20.2M"
          change="+14.2% vs mês anterior"
          changeType="positive"
          icon={DollarSign}
          variant="success"
        />
        <StatCard
          title="Média Mensal"
          value="€ 3.37M"
          change="+8.5% vs trimestre anterior"
          changeType="positive"
          icon={TrendingUp}
          variant="default"
        />
        <StatCard
          title="Países Ativos"
          value="5"
          change="Total em operação"
          changeType="neutral"
          icon={Globe}
          variant="default"
        />
        <StatCard
          title="Categorias Fiscais"
          value="5"
          change="Em cobrança ativa"
          changeType="neutral"
          icon={Package}
          variant="default"
        />
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Receita vs Previsão (6 meses)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={receitaPorMes}>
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
                  dataKey="receita"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Receita Real"
                />
                <Line
                  type="monotone"
                  dataKey="previsao"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Previsão"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Receita por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={receitaPorCategoria}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ categoria, percentual }) => `${categoria}: ${percentual}%`}
                  outerRadius={100}
                  fill="hsl(var(--chart-1))"
                  dataKey="valor"
                >
                  {receitaPorCategoria.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Gráfico de Barras - Receita por País */}
      <Card>
        <CardHeader>
          <CardTitle>Receita Fiscal por País</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={receitaPorPais}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="pais" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Bar dataKey="receita" fill="hsl(var(--chart-1))" name="Receita (€)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Tabela Detalhada */}
      <Card>
        <CardHeader>
          <CardTitle>Detalhamento por País e Variação</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>País</TableHead>
                <TableHead className="text-right">Receita Total</TableHead>
                <TableHead className="text-right">Variação (%)</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {receitaPorPais.map((item) => (
                <TableRow key={item.pais}>
                  <TableCell className="font-medium">{item.pais}</TableCell>
                  <TableCell className="text-right">
                    € {(item.receita / 1000000).toFixed(2)}M
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={item.variacao > 0 ? "text-success" : "text-destructive"}>
                      {item.variacao > 0 ? "+" : ""}
                      {item.variacao}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={item.variacao > 0 ? "text-success" : "text-destructive"}>
                      {item.variacao > 0 ? "Crescimento" : "Declínio"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Tabela de Categorias */}
      <Card>
        <CardHeader>
          <CardTitle>Detalhamento por Categoria Fiscal</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Categoria</TableHead>
                <TableHead className="text-right">Valor Total</TableHead>
                <TableHead className="text-right">Percentual</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {receitaPorCategoria.map((item) => (
                <TableRow key={item.categoria}>
                  <TableCell className="font-medium">{item.categoria}</TableCell>
                  <TableCell className="text-right">
                    € {(item.valor / 1000000).toFixed(2)}M
                  </TableCell>
                  <TableCell className="text-right">{item.percentual}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
