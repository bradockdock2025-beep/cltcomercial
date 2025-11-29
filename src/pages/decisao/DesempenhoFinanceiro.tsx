import { TrendingUp, TrendingDown, DollarSign, Wallet, PiggyBank, CreditCard } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

const monthlyRevenue = [
  { month: "Jul", receita: 3800, prevista: 3600, comissoes: 190, crescimento: 5.5 },
  { month: "Ago", receita: 4100, prevista: 3900, comissoes: 205, crescimento: 7.9 },
  { month: "Set", receita: 4350, prevista: 4200, comissoes: 218, crescimento: 6.1 },
  { month: "Out", receita: 4600, prevista: 4400, comissoes: 230, crescimento: 5.7 },
  { month: "Nov", receita: 4950, prevista: 4700, comissoes: 248, crescimento: 7.6 },
  { month: "Dez", receita: 5200, prevista: 4900, comissoes: 260, crescimento: 5.0 },
];

const revenueVariation = [
  { categoria: "Alimentos", receita: 8500, variacao: 12.5, status: "positive" },
  { categoria: "Tecnologia", receita: 6200, variacao: 8.3, status: "positive" },
  { categoria: "Farmacêutico", receita: 4800, variacao: -2.1, status: "negative" },
  { categoria: "Têxtil", receita: 3200, variacao: 15.7, status: "positive" },
  { categoria: "Automóvel", receita: 2800, variacao: 4.2, status: "positive" },
  { categoria: "Construção", receita: 2300, variacao: -5.4, status: "negative" },
];

const quarterlyPerformance = [
  { trimestre: "Q1 2024", receitaFiscal: 11200, receitaPlataforma: 560, impostos: 2688 },
  { trimestre: "Q2 2024", receitaFiscal: 12800, receitaPlataforma: 640, impostos: 3072 },
  { trimestre: "Q3 2024", receitaFiscal: 13900, receitaPlataforma: 695, impostos: 3336 },
  { trimestre: "Q4 2024", receitaFiscal: 14750, receitaPlataforma: 738, impostos: 3540 },
];

const DesempenhoFinanceiro = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Desempenho Financeiro</h1>
        <p className="text-muted-foreground mt-2">
          Análise detalhada de receitas, comissões e performance econômica
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Receita Fiscal Total"
          value="€24.5M"
          change="+12.5% vs período anterior"
          changeType="positive"
          icon={DollarSign}
          variant="default"
        />
        <StatCard
          title="Receita da Plataforma"
          value="€1.23M"
          change="+9.7% vs período anterior"
          changeType="positive"
          icon={Wallet}
          variant="success"
        />
        <StatCard
          title="Variação de Receita"
          value="+8.4%"
          change="Tendência positiva"
          changeType="positive"
          icon={TrendingUp}
          variant="default"
        />
        <StatCard
          title="Margem Média"
          value="5.02%"
          change="+0.3pp vs período anterior"
          changeType="positive"
          icon={PiggyBank}
          variant="success"
        />
      </div>

      {/* Receita Prevista vs Real */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Receita Prevista vs Real (Semestral)</CardTitle>
          <CardDescription>
            Comparação entre valores projetados e valores realizados em milhares de euros
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="linha" className="space-y-4">
            <TabsList>
              <TabsTrigger value="linha">Linha do Tempo</TabsTrigger>
              <TabsTrigger value="area">Área Acumulada</TabsTrigger>
              <TabsTrigger value="crescimento">Taxa de Crescimento</TabsTrigger>
            </TabsList>

            <TabsContent value="linha">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="prevista"
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Receita Prevista"
                  />
                  <Line
                    type="monotone"
                    dataKey="receita"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    name="Receita Real"
                  />
                  <Line
                    type="monotone"
                    dataKey="comissoes"
                    stroke="hsl(var(--success))"
                    strokeWidth={2}
                    name="Comissões"
                  />
                </LineChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="area">
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="prevista"
                    stackId="1"
                    stroke="hsl(var(--muted-foreground))"
                    fill="hsl(var(--muted))"
                    name="Receita Prevista"
                  />
                  <Area
                    type="monotone"
                    dataKey="receita"
                    stackId="2"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                    name="Receita Real"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="crescimento">
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="crescimento" fill="hsl(var(--success))" name="Taxa de Crescimento (%)" radius={[8, 8, 0, 0]} />
                  <Line
                    type="monotone"
                    dataKey="receita"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Receita Real"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Variação por Categoria */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Variação de Receita por Categoria</CardTitle>
            <CardDescription>Crescimento percentual por segmento</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueVariation.map((item) => (
                <div key={item.categoria} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{item.categoria}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">€{item.receita.toLocaleString()}k</span>
                      <span
                        className={`text-xs font-bold flex items-center gap-1 ${
                          item.status === "positive" ? "text-success" : "text-destructive"
                        }`}
                      >
                        {item.status === "positive" ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {item.variacao > 0 ? "+" : ""}
                        {item.variacao}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        item.status === "positive" ? "bg-success" : "bg-destructive"
                      }`}
                      style={{ width: `${Math.min(Math.abs(item.variacao) * 5, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Trimestral */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Performance Trimestral 2024</CardTitle>
            <CardDescription>Receita fiscal, comissões e impostos por trimestre</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={quarterlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="trimestre" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="receitaFiscal" fill="hsl(var(--primary))" name="Receita Fiscal" radius={[4, 4, 0, 0]} />
                <Bar dataKey="receitaPlataforma" fill="hsl(var(--success))" name="Receita Plataforma" radius={[4, 4, 0, 0]} />
                <Bar dataKey="impostos" fill="hsl(var(--accent))" name="Impostos" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DesempenhoFinanceiro;
