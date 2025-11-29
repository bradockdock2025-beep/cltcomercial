import { Building2, Users, Award, Shield } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const operadoresPorVolume = [
  { operador: "TransLog Africa", volume: 850, receita: 2450000 },
  { operador: "Safari Logistics", volume: 620, receita: 1890000 },
  { operador: "Cargo Express", volume: 480, receita: 1560000 },
  { operador: "Ocean Freight SA", volume: 380, receita: 1280000 },
  { operador: "Continental Cargo", volume: 294, receita: 980000 },
];

const despachantesAtivos = [
  { mes: "Jan", ativos: 145, novos: 12 },
  { mes: "Fev", ativos: 152, novos: 15 },
  { mes: "Mar", ativos: 158, novos: 10 },
  { mes: "Abr", ativos: 165, novos: 18 },
  { mes: "Mai", ativos: 171, novos: 14 },
  { mes: "Jun", ativos: 178, novos: 16 },
];

const segurosPorTipo = [
  { tipo: "Carga Geral", total: 1245, valor: 3500000 },
  { tipo: "Transporte Especial", total: 456, valor: 2800000 },
  { tipo: "Mercadoria Perecível", total: 328, valor: 1200000 },
  { tipo: "Produtos Químicos", total: 195, valor: 2100000 },
];

const topOperadores = [
  {
    nome: "TransLog Africa",
    pais: "Angola",
    embarques: 850,
    receita: "2.45M €",
    taxaEntrega: "98.5%",
    certificacao: "ISO 9001",
  },
  {
    nome: "Safari Logistics",
    pais: "África do Sul",
    embarques: 620,
    receita: "1.89M €",
    taxaEntrega: "97.2%",
    certificacao: "ISO 9001",
  },
  {
    nome: "Cargo Express",
    pais: "Moçambique",
    embarques: 480,
    receita: "1.56M €",
    taxaEntrega: "96.8%",
    certificacao: "ISO 14001",
  },
  {
    nome: "Ocean Freight SA",
    pais: "África do Sul",
    embarques: 380,
    receita: "1.28M €",
    taxaEntrega: "95.5%",
    certificacao: "ISO 9001",
  },
  {
    nome: "Continental Cargo",
    pais: "Namíbia",
    embarques: 294,
    receita: "980K €",
    taxaEntrega: "94.2%",
    certificacao: "-",
  },
];

const topDespachantes = [
  {
    nome: "João Silva",
    empresa: "TransLog Africa",
    processos: 234,
    taxaSucesso: "99.1%",
    tempoMedio: "2.3h",
    status: "Ativo",
  },
  {
    nome: "Maria Santos",
    empresa: "Safari Logistics",
    processos: 198,
    taxaSucesso: "98.5%",
    tempoMedio: "2.5h",
    status: "Ativo",
  },
  {
    nome: "Carlos Mendes",
    empresa: "Cargo Express",
    processos: 187,
    taxaSucesso: "97.8%",
    tempoMedio: "2.8h",
    status: "Ativo",
  },
  {
    nome: "Ana Costa",
    empresa: "Ocean Freight SA",
    processos: 156,
    taxaSucesso: "98.9%",
    tempoMedio: "2.1h",
    status: "Ativo",
  },
  {
    nome: "Pedro Alves",
    empresa: "Continental Cargo",
    processos: 143,
    taxaSucesso: "96.5%",
    tempoMedio: "3.2h",
    status: "Ativo",
  },
];

export default function GestaoLogistica() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gestão Logística</h1>
        <p className="text-muted-foreground mt-2">
          Operadores, despachantes e seguros obrigatórios
        </p>
      </div>

      <DashboardFilters />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Operadores Logísticos"
          value="48"
          change="+3 novos este mês"
          changeType="positive"
          icon={Building2}
          variant="default"
        />
        <StatCard
          title="Despachantes Ativos"
          value="178"
          change="+16 vs mês anterior"
          changeType="positive"
          icon={Users}
          variant="success"
        />
        <StatCard
          title="Certificações Ativas"
          value="42"
          change="87.5% dos operadores"
          changeType="neutral"
          icon={Award}
          variant="warning"
        />
        <StatCard
          title="Seguros Obrigatórios"
          value="2,224"
          change="9.63M € em cobertura"
          changeType="positive"
          icon={Shield}
          variant="success"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Operadores por Volume</CardTitle>
            <CardDescription>Embarques realizados</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={operadoresPorVolume} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="operador" type="category" width={150} />
                <Tooltip />
                <Legend />
                <Bar dataKey="volume" fill="hsl(var(--chart-1))" name="Volume" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Despachantes Ativos</CardTitle>
            <CardDescription>Evolução mensal</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={despachantesAtivos}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="ativos"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  name="Ativos"
                />
                <Line
                  type="monotone"
                  dataKey="novos"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  name="Novos"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Seguros Obrigatórios por Tipo</CardTitle>
          <CardDescription>Total de apólices e valor coberto</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={segurosPorTipo}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tipo" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar
                yAxisId="left"
                dataKey="total"
                fill="hsl(var(--chart-1))"
                name="Total de Apólices"
              />
              <Bar
                yAxisId="right"
                dataKey="valor"
                fill="hsl(var(--chart-2))"
                name="Valor (€)"
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Operadores Logísticos</CardTitle>
            <CardDescription>Desempenho e certificações</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Operador</TableHead>
                  <TableHead>País</TableHead>
                  <TableHead>Embarques</TableHead>
                  <TableHead>Receita</TableHead>
                  <TableHead>Entrega</TableHead>
                  <TableHead>Cert.</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topOperadores.map((op) => (
                  <TableRow key={op.nome}>
                    <TableCell className="font-medium">{op.nome}</TableCell>
                    <TableCell>{op.pais}</TableCell>
                    <TableCell>{op.embarques}</TableCell>
                    <TableCell>{op.receita}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{op.taxaEntrega}</Badge>
                    </TableCell>
                    <TableCell>
                      {op.certificacao !== "-" ? (
                        <Badge variant="outline">{op.certificacao}</Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top 5 Despachantes</CardTitle>
            <CardDescription>Performance individual</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Processos</TableHead>
                  <TableHead>Sucesso</TableHead>
                  <TableHead>Tempo</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topDespachantes.map((desp) => (
                  <TableRow key={desp.nome}>
                    <TableCell className="font-medium">{desp.nome}</TableCell>
                    <TableCell>{desp.empresa}</TableCell>
                    <TableCell>{desp.processos}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{desp.taxaSucesso}</Badge>
                    </TableCell>
                    <TableCell>{desp.tempoMedio}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{desp.status}</Badge>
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
