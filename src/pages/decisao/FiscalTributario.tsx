import { Receipt, FileText, CheckCircle2, AlertCircle, TrendingUp, DollarSign } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const taxData = [
  { month: "Jul", iva: 1200, aduaneiro: 850, transporte: 340, seguros: 180 },
  { month: "Ago", iva: 1350, aduaneiro: 920, transporte: 380, seguros: 195 },
  { month: "Set", iva: 1420, aduaneiro: 980, transporte: 410, seguros: 210 },
  { month: "Out", iva: 1580, aduaneiro: 1050, transporte: 450, seguros: 230 },
  { month: "Nov", iva: 1680, aduaneiro: 1120, transporte: 480, seguros: 245 },
  { month: "Dez", iva: 1750, aduaneiro: 1180, transporte: 510, seguros: 260 },
];

const taxByCountry = [
  { pais: "Portugal", impostos: 3200, conformidade: 98.5 },
  { pais: "Brasil", impostos: 2800, conformidade: 95.2 },
  { pais: "Angola", impostos: 1950, conformidade: 92.8 },
  { pais: "Moçambique", impostos: 1650, conformidade: 94.1 },
  { pais: "Cabo Verde", impostos: 980, conformidade: 97.3 },
];

const complianceDistribution = [
  { name: "Conformes", value: 88, color: "hsl(var(--success))" },
  { name: "Pendentes", value: 9, color: "hsl(var(--warning))" },
  { name: "Não Conformes", value: 3, color: "hsl(var(--destructive))" },
];

const topCompanies = [
  { empresa: "Tech Solutions SA", impostos: "€485k", taxa: 22.5, status: "conforme" },
  { empresa: "Global Trade Ltd", impostos: "€412k", taxa: 21.8, status: "conforme" },
  { empresa: "Import Export Corp", impostos: "€385k", taxa: 23.1, status: "pendente" },
  { empresa: "Logistics Pro", impostos: "€342k", taxa: 20.9, status: "conforme" },
  { empresa: "Trading International", impostos: "€318k", taxa: 19.5, status: "não conforme" },
];

const FiscalTributario = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Fiscal e Tributário</h1>
        <p className="text-muted-foreground mt-2">
          Gestão de impostos, taxas e análise de conformidade fiscal
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Impostos Recolhidos"
          value="€5.8M"
          change="+11.3% vs período anterior"
          changeType="positive"
          icon={Receipt}
          variant="default"
        />
        <StatCard
          title="Receita de Transporte"
          value="€2.4M"
          change="+8.7% vs período anterior"
          changeType="positive"
          icon={DollarSign}
          variant="success"
        />
        <StatCard
          title="Seguros Obrigatórios"
          value="€1.2M"
          change="+6.9% vs período anterior"
          changeType="positive"
          icon={FileText}
          variant="default"
        />
        <StatCard
          title="Taxa de Conformidade"
          value="95.8%"
          change="+2.1pp vs período anterior"
          changeType="positive"
          icon={CheckCircle2}
          variant="success"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Impostos Recolhidos por Categoria (Semestral)</CardTitle>
            <CardDescription>Evolução mensal de IVA, impostos aduaneiros, transporte e seguros</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={taxData}>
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
                <Bar dataKey="iva" fill="hsl(var(--primary))" name="IVA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="aduaneiro" fill="hsl(var(--success))" name="Aduaneiro" radius={[4, 4, 0, 0]} />
                <Bar dataKey="transporte" fill="hsl(var(--accent))" name="Transporte" radius={[4, 4, 0, 0]} />
                <Bar dataKey="seguros" fill="hsl(var(--warning))" name="Seguros" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição de Conformidade</CardTitle>
            <CardDescription>Status fiscal das empresas registadas</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={complianceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {complianceDistribution.map((entry, index) => (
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
            <div className="mt-4 space-y-2">
              {complianceDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-semibold ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Impostos e Conformidade por País</CardTitle>
            <CardDescription>Receita fiscal e taxa de conformidade</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={taxByCountry} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="pais" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="impostos" fill="hsl(var(--primary))" name="Impostos (€k)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Top 5 Empresas por Impostos</CardTitle>
            <CardDescription>Ranking por volume de impostos recolhidos</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Impostos</TableHead>
                  <TableHead>Taxa</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topCompanies.map((company) => (
                  <TableRow key={company.empresa}>
                    <TableCell className="font-medium">{company.empresa}</TableCell>
                    <TableCell className="font-semibold">{company.impostos}</TableCell>
                    <TableCell>{company.taxa}%</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          company.status === "conforme"
                            ? "default"
                            : company.status === "pendente"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {company.status === "conforme" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {company.status === "não conforme" && <AlertCircle className="w-3 h-3 mr-1" />}
                        {company.status}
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
};

export default FiscalTributario;
