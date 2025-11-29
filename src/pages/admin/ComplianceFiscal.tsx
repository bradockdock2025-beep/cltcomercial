import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  Banknote,
  CalendarClock,
  CheckCircle2,
  FileBadge,
  FileCheck2,
  FileWarning,
  Globe2,
  Layers,
  Shield,
  Stamp,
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

const arrecadacaoData = [
  { mes: "Jan", previsto: 4.2, recolhido: 4.0 },
  { mes: "Fev", previsto: 4.1, recolhido: 4.3 },
  { mes: "Mar", previsto: 4.5, recolhido: 4.6 },
  { mes: "Abr", previsto: 4.4, recolhido: 4.2 },
  { mes: "Mai", previsto: 4.8, recolhido: 4.9 },
  { mes: "Jun", previsto: 5.0, recolhido: 5.2 },
];

const obrigaçõesPorPais = [
  { pais: "Brasil", pendentes: 18, risco: 6 },
  { pais: "Portugal", pendentes: 9, risco: 2 },
  { pais: "Angola", pendentes: 14, risco: 4 },
  { pais: "Moçambique", pendentes: 11, risco: 3 },
  { pais: "EUA", pendentes: 7, risco: 1 },
];

const statusDocumentos = [
  { name: "Conformes", value: 72, color: "hsl(var(--success))" },
  { name: "Pendentes", value: 18, color: "hsl(var(--warning))" },
  { name: "Irregulares", value: 10, color: "hsl(var(--destructive))" },
];

const obrigacoesCriticas = [
  { pais: "Brasil", obrigacao: "DCTF Mensal", vencimento: "2024-12-07", risco: "alto", status: "Pendente" },
  { pais: "Portugal", obrigacao: "IVA - Declaração periódica", vencimento: "2024-12-10", risco: "medio", status: "Em validação" },
  { pais: "Angola", obrigacao: "Imposto Industrial", vencimento: "2024-12-05", risco: "alto", status: "Pendente" },
  { pais: "Moçambique", obrigacao: "IVA - Regularização", vencimento: "2024-12-15", risco: "baixo", status: "Programado" },
  { pais: "EUA", obrigacao: "Sales Tax Filing", vencimento: "2024-12-20", risco: "medio", status: "Aguardando docs" },
];

const documentosFiscais = [
  { id: "#DF-8821", empresa: "Atlantic Trade SA", tipo: "Nota Fiscal Eletrônica", status: "pendente", prazo: "4h", valor: "€ 82.300" },
  { id: "#DF-8818", empresa: "Porto Global", tipo: "Invoice Importação", status: "irregular", prazo: "Urgente", valor: "€ 54.120" },
  { id: "#DF-8813", empresa: "LogMed Solutions", tipo: "Nota Fiscal Eletrônica", status: "conforme", prazo: "OK", valor: "€ 32.900" },
  { id: "#DF-8809", empresa: "ViaMar Cargo", tipo: "Declaração Aduaneira", status: "pendente", prazo: "12h", valor: "€ 41.750" },
  { id: "#DF-8801", empresa: "TechParts Intl", tipo: "Invoice Exportação", status: "conforme", prazo: "OK", valor: "€ 26.480" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const statusDocStyles: Record<string, { label: string; className: string }> = {
  conforme: { label: "Conforme", className: "bg-success/15 text-success border-success/30" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning border-warning/30" },
  irregular: { label: "Irregular", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function ComplianceFiscal() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fiscal & Tributário</h1>
          <p className="text-muted-foreground">
            Monitoramento de obrigações fiscais, arrecadação prevista x recolhida e status documental.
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
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria fiscal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="iva">IVA / VAT</SelectItem>
                <SelectItem value="icms">ICMS / Sales Tax</SelectItem>
                <SelectItem value="aduana">Aduaneiro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de conformidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Pendências e risco</SelectItem>
                <SelectItem value="conforme">Conformes</SelectItem>
                <SelectItem value="pendente">Pendentes</SelectItem>
                <SelectItem value="irregular">Irregulares</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Arrecadação recolhida"
          value="€ 5.2M"
          change="+11% vs previsto"
          changeType="positive"
          icon={Banknote}
          variant="success"
        />
        <StatCard
          title="Obrigações pendentes"
          value="48"
          change="12 com risco alto"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Documentos fiscais críticos"
          value="27"
          change="Expiram em 15 dias"
          changeType="negative"
          icon={FileWarning}
          variant="warning"
        />
        <StatCard
          title="Conformidade documental"
          value="92%"
          change="+2.4% vs mês anterior"
          changeType="positive"
          icon={FileCheck2}
          variant="default"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Arrecadação Prevista vs Recolhida</CardTitle>
              <CardDescription>Milhões de euros por mês</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Recolhimento acima da meta
            </Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={arrecadacaoData}>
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
                <Line type="monotone" dataKey="previsto" name="Previsto" stroke="hsl(var(--muted-foreground))" strokeWidth={3} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="recolhido" name="Recolhido" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Status Documental</CardTitle>
            <CardDescription>Notas, invoices e declarações</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDocumentos}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusDocumentos.map((entry, index) => (
                      <Cell key={`doc-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              {statusDocumentos.map((item) => (
                <div key={item.name} className="rounded-lg border bg-muted/40 p-3">
                  <p className="text-muted-foreground">{item.name}</p>
                  <p className="text-2xl font-bold">{item.value}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Obrigações Pendentes por País</CardTitle>
            <CardDescription>Quantidade e itens de risco elevado</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={obrigaçõesPorPais}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="pais" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="pendentes" name="Pendentes" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
                <Bar dataKey="risco" name="Risco alto" fill="hsl(var(--destructive))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Fila de Prioridades</CardTitle>
              <CardDescription>Obrigações com SLA curto</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <Stamp className="w-4 h-4" />
              Fiscalização ativa
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {obrigacoesCriticas.map((item) => (
              <div
                key={`${item.pais}-${item.obrigacao}`}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-4"
              >
                <div>
                  <p className="font-semibold">{item.obrigacao}</p>
                  <p className="text-sm text-muted-foreground">{item.pais}</p>
                  <p className="text-sm text-muted-foreground">Vence em {new Date(item.vencimento).toLocaleDateString("pt-PT")}</p>
                </div>
                <div className="text-right space-y-2">
                  <Badge className={riscoStyles[item.risco].className} variant="outline">
                    {riscoStyles[item.risco].label}
                  </Badge>
                  <Badge variant="secondary">{item.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Documentos Fiscais Monitorados</CardTitle>
          <CardDescription>Notas, invoices e declarações com sinalização</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Prazo</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documentosFiscais.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.tipo}</TableCell>
                  <TableCell>
                    <Badge className={statusDocStyles[item.status].className} variant="outline">
                      {statusDocStyles[item.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.prazo}</TableCell>
                  <TableCell>{item.valor}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Validar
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
