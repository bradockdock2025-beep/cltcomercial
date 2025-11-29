import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  Globe2,
  Layers,
  ScanSearch,
  ShoppingCart,
  Shield,
  Tag,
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

const pedidosTrend = [
  { mes: "Jan", sinalizados: 62, conformes: 210 },
  { mes: "Fev", sinalizados: 74, conformes: 232 },
  { mes: "Mar", sinalizados: 68, conformes: 245 },
  { mes: "Abr", sinalizados: 81, conformes: 258 },
  { mes: "Mai", sinalizados: 77, conformes: 270 },
  { mes: "Jun", sinalizados: 69, conformes: 286 },
];

const pedidosPorCategoria = [
  { categoria: "Tecnologia", total: 94, risco: 12 },
  { categoria: "Farma", total: 72, risco: 16 },
  { categoria: "Maquinário", total: 68, risco: 10 },
  { categoria: "Moda", total: 54, risco: 6 },
  { categoria: "Alimentos", total: 49, risco: 8 },
];

const pedidosRisco = [
  { pedido: "#PO-9821", empresa: "Atlantic Trade SA", valor: "€ 428.900", impostos: "€ 62.150", risco: "alto", status: "Bloqueado" },
  { pedido: "#PO-9775", empresa: "AgroExport Lda", valor: "€ 189.300", impostos: "€ 21.840", risco: "medio", status: "Em revisão" },
  { pedido: "#PO-9752", empresa: "LogMed Solutions", valor: "€ 96.700", impostos: "€ 11.540", risco: "medio", status: "Reprocessando" },
  { pedido: "#PO-9730", empresa: "ViaMar Cargo", valor: "€ 255.400", impostos: "€ 33.110", risco: "alto", status: "Em análise fiscal" },
  { pedido: "#PO-9719", empresa: "TechParts Intl", valor: "€ 142.800", impostos: "€ 18.420", risco: "baixo", status: "Liberado c/ ressalva" },
];

const filaAuditoria = [
  { pedido: "#PO-9704", empresa: "Porto Global", valor: "€ 88.600", motivo: "Origem não comprovada", sla: "4h", risco: "alto" },
  { pedido: "#PO-9699", empresa: "Atlantic Trade SA", valor: "€ 61.900", motivo: "NCM divergente", sla: "6h", risco: "medio" },
  { pedido: "#PO-9692", empresa: "LogMed Solutions", valor: "€ 43.700", motivo: "Seguro aduaneiro", sla: "12h", risco: "medio" },
  { pedido: "#PO-9685", empresa: "AgroExport Lda", valor: "€ 35.900", motivo: "Invoice incompleta", sla: "24h", risco: "baixo" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function CompliancePedidos() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transações & Pedidos</h1>
          <p className="text-muted-foreground">
            Monitoramento de pedidos com risco fiscal/aduaneiro, SLA de validação e filas de auditoria.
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
                <SelectValue placeholder="País" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os países</SelectItem>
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
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="tech">Tecnologia</SelectItem>
                <SelectItem value="farma">Farmacêutico</SelectItem>
                <SelectItem value="maquinas">Maquinário</SelectItem>
                <SelectItem value="fashion">Moda</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de risco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Pedidos em risco</SelectItem>
                <SelectItem value="conformes">Conformes</SelectItem>
                <SelectItem value="auditoria">Fila de auditoria</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Pedidos sinalizados"
          value="81"
          change="+9 vs período anterior"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Pedidos conformes"
          value="286"
          change="+5.3% vs mês anterior"
          changeType="positive"
          icon={BadgeCheck}
          variant="success"
        />
        <StatCard
          title="Ticket médio sinalizado"
          value="€ 148K"
          change="Risco concentrado em tech/maquinário"
          changeType="neutral"
          icon={Tag}
          variant="warning"
        />
        <StatCard
          title="SLA médio de revisão"
          value="6h 10m"
          change="-25m vs semana passada"
          changeType="positive"
          icon={CheckCircle2}
          variant="default"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução de Pedidos Sinalizados</CardTitle>
            <CardDescription>Sinalizados vs conformes por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={pedidosTrend}>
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
                <Line type="monotone" dataKey="conformes" name="Conformes" stroke="hsl(var(--success))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Pedidos por Categoria</CardTitle>
            <CardDescription>Volume total e itens de risco</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={pedidosPorCategoria}>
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
                <Bar dataKey="total" name="Total" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="risco" name="Risco" fill="hsl(var(--warning))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pedidos com Problemas de Compliance</CardTitle>
          <CardDescription>Pedidos com risco fiscal/aduaneiro em aberto</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nº do pedido</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Impostos</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pedidosRisco.map((item) => (
                <TableRow key={item.pedido}>
                  <TableCell className="font-mono text-sm">{item.pedido}</TableCell>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.valor}</TableCell>
                  <TableCell>{item.impostos}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.status}</Badge>
                  </TableCell>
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
            <CardTitle>Fila de Auditoria</CardTitle>
            <CardDescription>Pedidos escalados para validação fiscal e aduaneira</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <FileSearch className="w-4 h-4" />
            Em revisão
          </Badge>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nº</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>SLA</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filaAuditoria.map((item) => (
                <TableRow key={item.pedido}>
                  <TableCell className="font-mono text-sm">{item.pedido}</TableCell>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.valor}</TableCell>
                  <TableCell>{item.motivo}</TableCell>
                  <TableCell>{item.sla}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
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
