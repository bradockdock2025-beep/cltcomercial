import { DollarSign, TrendingUp, AlertTriangle, ShoppingCart, Receipt, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const revenueData = [
  { month: "Jan", prevista: 4000, real: 4200 },
  { month: "Fev", prevista: 3800, real: 3900 },
  { month: "Mar", prevista: 4200, real: 4500 },
  { month: "Abr", prevista: 3900, real: 4100 },
  { month: "Mai", prevista: 4500, real: 4800 },
  { month: "Jun", prevista: 4800, real: 5200 },
];

const transactionData = [
  { day: "Seg", transacoes: 245 },
  { day: "Ter", transacoes: 312 },
  { day: "Qua", transacoes: 289 },
  { day: "Qui", transacoes: 356 },
  { day: "Sex", transacoes: 421 },
  { day: "Sáb", transacoes: 198 },
  { day: "Dom", transacoes: 156 },
];

const riskData = [
  { name: "Baixo Risco", value: 65, color: "hsl(var(--success))" },
  { name: "Médio Risco", value: 25, color: "hsl(var(--warning))" },
  { name: "Alto Risco", value: 10, color: "hsl(var(--destructive))" },
];

const topOperators = [
  { name: "DHL Express", revenue: "€2.4M", transactions: 3421, growth: "+12.5%" },
  { name: "FedEx International", revenue: "€2.1M", transactions: 2987, growth: "+8.3%" },
  { name: "Transportes Rápidos SA", revenue: "€1.8M", transactions: 2654, growth: "+15.2%" },
  { name: "Logística Global", revenue: "€1.5M", transactions: 2156, growth: "+6.7%" },
  { name: "Express Cargo", revenue: "€1.2M", transactions: 1843, growth: "+9.1%" },
];

const Index = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Dashboard Central</h1>
        <p className="text-muted-foreground mt-2">Visão consolidada dos principais indicadores do sistema</p>
      </div>

      {/* Filters */}
      <DashboardFilters />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Receita Fiscal Total"
          value="€24.5M"
          change="+12.5% vs mês anterior"
          changeType="positive"
          icon={DollarSign}
          variant="default"
        />
        <StatCard
          title="Volume de Transações"
          value="18,456"
          change="+8.2% vs mês anterior"
          changeType="positive"
          icon={ShoppingCart}
          variant="success"
        />
        <StatCard
          title="Nível de Risco"
          value="Médio"
          change="10% alto risco"
          changeType="negative"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          title="Ticket Médio"
          value="€1,328"
          change="+3.1% vs mês anterior"
          changeType="positive"
          icon={TrendingUp}
          variant="default"
        />
        <StatCard
          title="Impostos Recolhidos"
          value="€5.8M"
          change="+11.3% vs mês anterior"
          changeType="positive"
          icon={Receipt}
          variant="success"
        />
        <StatCard
          title="Receita da Plataforma"
          value="€486K"
          change="+9.7% vs mês anterior"
          changeType="positive"
          icon={Wallet}
          variant="default"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Receita Prevista vs Real</CardTitle>
            <CardDescription>Comparação mensal em milhares de euros</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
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
                <Line
                  type="monotone"
                  dataKey="prevista"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                <Line
                  type="monotone"
                  dataKey="real"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Volume de Transações Semanal</CardTitle>
            <CardDescription>Distribuição por dia da semana</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={transactionData}>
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
                <Bar dataKey="transacoes" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Mapa de Risco Fiscal</CardTitle>
            <CardDescription>Distribuição por nível de risco</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Top 5 Operadores Logísticos</CardTitle>
            <CardDescription>Ranking por receita e volume de transações</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topOperators.map((operator, index) => (
                <div
                  key={operator.name}
                  className="flex items-center justify-between p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{operator.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {operator.transactions.toLocaleString()} transações
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-foreground">{operator.revenue}</p>
                    <p className="text-sm text-success font-medium">{operator.growth}</p>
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

export default Index;
