import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  Box,
  CalendarClock,
  CheckCircle2,
  Filter,
  Globe2,
  Layers,
  Lock,
  ScanSearch,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const sensiveisPorCategoria = [
  { categoria: "HS 85 - Tecnologia", volume: 54, risco: 18 },
  { categoria: "NCM 30 - Farma", volume: 38, risco: 14 },
  { categoria: "HS 84 - Máquinas", volume: 46, risco: 12 },
  { categoria: "HS 90 - Equip. Médicos", volume: 32, risco: 10 },
  { categoria: "HS 27 - Combustíveis", volume: 28, risco: 9 },
];

const tendenciaProdutos = [
  { mes: "Jan", sinalizados: 32, liberados: 142 },
  { mes: "Fev", sinalizados: 36, liberados: 151 },
  { mes: "Mar", sinalizados: 41, liberados: 163 },
  { mes: "Abr", sinalizados: 39, liberados: 172 },
  { mes: "Mai", sinalizados: 44, liberados: 180 },
  { mes: "Jun", sinalizados: 42, liberados: 188 },
];

const produtosCriticos = [
  { codigo: "HS 8542.31", descricao: "Circuitos integrados", risco: "alto", status: "Bloqueado", motivo: "Origem não comprovada" },
  { codigo: "NCM 3004.90", descricao: "Medicamentos variados", risco: "alto", status: "Em análise", motivo: "Licença sanitária pendente" },
  { codigo: "HS 8471.30", descricao: "Máquinas automáticas de processamento", risco: "medio", status: "Revisão fiscal", motivo: "NCM divergente" },
  { codigo: "HS 9018.90", descricao: "Instrumentos médicos", risco: "medio", status: "Validação documental", motivo: "Certificação incompleta" },
  { codigo: "HS 2710.19", descricao: "Óleos minerais", risco: "alto", status: "Bloqueado", motivo: "Seguro aduaneiro" },
];

const inventarioMonitorado = [
  { sku: "SKU-TECH-9821", produto: "Módulo IoT Industrial", categoria: "HS 85 - Tecnologia", estoque: 1240, risco: "medio", conformidade: 92 },
  { sku: "SKU-FARMA-4410", produto: "Kit Diagnóstico Rápido", categoria: "NCM 30 - Farma", estoque: 860, risco: "alto", conformidade: 78 },
  { sku: "SKU-MAQ-7712", produto: "Guincho Hidráulico", categoria: "HS 84 - Máquinas", estoque: 430, risco: "medio", conformidade: 88 },
  { sku: "SKU-MED-3311", produto: "Monitor Multiparâmetro", categoria: "HS 90 - Equip. Médicos", estoque: 520, risco: "baixo", conformidade: 95 },
  { sku: "SKU-COMB-2230", produto: "Lubrificante Industrial", categoria: "HS 27 - Combustíveis", estoque: 390, risco: "alto", conformidade: 74 },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function ComplianceProdutos() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Produtos</h1>
          <p className="text-muted-foreground">
            Visão de itens sensíveis por HS/NCM, status de liberação e inventário monitorado.
          </p>
        </div>

        <div className="grid gap-3 bg-card border rounded-xl shadow-card p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="30">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 90 dias</SelectItem>
                <SelectItem value="365">Últimos 12 meses</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Origem" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="br">Brasil</SelectItem>
                <SelectItem value="pt">Portugal</SelectItem>
                <SelectItem value="ao">Angola</SelectItem>
                <SelectItem value="mz">Moçambique</SelectItem>
                <SelectItem value="us">EUA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="hs">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hs">HS / NCM sensíveis</SelectItem>
                <SelectItem value="tech">Tecnologia</SelectItem>
                <SelectItem value="farma">Farma</SelectItem>
                <SelectItem value="maquinas">Maquinário</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de risco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Itens em risco</SelectItem>
                <SelectItem value="bloqueados">Bloqueados</SelectItem>
                <SelectItem value="analise">Em análise</SelectItem>
                <SelectItem value="liberados">Liberados</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Itens sensíveis monitorados"
          value="188"
          change="+6.2% vs mês anterior"
          changeType="positive"
          icon={ScanSearch}
          variant="default"
        />
        <StatCard
          title="Produtos bloqueados"
          value="24"
          change="12 críticos HS/Tech"
          changeType="negative"
          icon={Lock}
          variant="destructive"
        />
        <StatCard
          title="Produtos liberados"
          value="188"
          change="+5.4% vs mês anterior"
          changeType="positive"
          icon={BadgeCheck}
          variant="success"
        />
        <StatCard
          title="SLA médio de liberação"
          value="5h 20m"
          change="-40m vs semana anterior"
          changeType="positive"
          icon={CheckCircle2}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução de Produtos Sinalizados</CardTitle>
            <CardDescription>Sinalizados vs liberados por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={tendenciaProdutos}>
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
                <Line type="monotone" dataKey="sinalizados" name="Sinalizados" stroke="hsl(var(--destructive))" strokeWidth={3} />
                <Line type="monotone" dataKey="liberados" name="Liberados" stroke="hsl(var(--success))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição por Categoria HS/NCM</CardTitle>
            <CardDescription>Volume de itens e quantidade em risco</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={sensiveisPorCategoria}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="categoria" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 12 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="volume" name="Volume" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="risco" name="Risco" fill="hsl(var(--warning))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Produtos Críticos</CardTitle>
          <CardDescription>Itens sensíveis com bloqueio ou revisão</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Código HS/NCM</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {produtosCriticos.map((item) => (
                <TableRow key={item.codigo}>
                  <TableCell className="font-mono text-sm">{item.codigo}</TableCell>
                  <TableCell className="font-medium">{item.descricao}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.status}</Badge>
                  </TableCell>
                  <TableCell>{item.motivo}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Analisar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Inventário Monitorado</CardTitle>
            <CardDescription>SKUs sensíveis e nível de conformidade</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Box className="w-4 h-4" />
            Atualizado
          </Badge>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead>Conformidade</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventarioMonitorado.map((item) => (
                <TableRow key={item.sku}>
                  <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                  <TableCell className="font-medium">{item.produto}</TableCell>
                  <TableCell>{item.categoria}</TableCell>
                  <TableCell>{item.estoque}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.conformidade}%</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm">Revisar</Button>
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
