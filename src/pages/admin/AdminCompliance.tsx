import { StatCard } from "@/components/dashboard/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertTriangle,
  BadgeCheck,
  BellRing,
  Clock3,
  FileWarning,
  Globe2,
  History,
  ScanSearch,
  ScrollText,
  Settings,
  Shield,
  ShieldCheck,
  FileText,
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

const complianceDonutData = [
  { name: "Aprovadas", value: 68, color: "hsl(var(--success))" },
  { name: "Pendentes", value: 22, color: "hsl(var(--warning))" },
  { name: "Rejeitadas", value: 10, color: "hsl(var(--destructive))" },
];

const alertTrendData = [
  { mes: "Jan", alertas: 58, resolvidos: 42 },
  { mes: "Fev", alertas: 64, resolvidos: 49 },
  { mes: "Mar", alertas: 71, resolvidos: 55 },
  { mes: "Abr", alertas: 66, resolvidos: 60 },
  { mes: "Mai", alertas: 74, resolvidos: 63 },
  { mes: "Jun", alertas: 69, resolvidos: 61 },
  { mes: "Jul", alertas: 63, resolvidos: 58 },
];

const riskDistribution = [
  { categoria: "NCM 84 - Máquinas", risco: 38 },
  { categoria: "NCM 30 - Farma", risco: 26 },
  { categoria: "NCM 90 - Equip. Médicos", risco: 18 },
  { categoria: "HS 27 - Combustíveis", risco: 12 },
  { categoria: "HS 85 - Tecnologia", risco: 9 },
];

const documentosCriticos = [
  {
    empresa: "AgroExport Lda",
    documento: "Licença de Importação",
    expiracao: "2024-12-04",
    status: "pendente",
  },
  {
    empresa: "Atlantic Trade SA",
    documento: "Certificado de Origem",
    expiracao: "2024-12-12",
    status: "irregular",
  },
  {
    empresa: "LogMed Solutions",
    documento: "Autorização Sanitária",
    expiracao: "2025-01-08",
    status: "conforme",
  },
  {
    empresa: "Porto Global",
    documento: "Seguro Aduaneiro",
    expiracao: "2024-12-20",
    status: "pendente",
  },
  {
    empresa: "ViaMar Cargo",
    documento: "Declaração Fiscal",
    expiracao: "2024-11-30",
    status: "irregular",
  },
  {
    empresa: "TechParts Intl",
    documento: "Compliance ROHS",
    expiracao: "2025-02-10",
    status: "conforme",
  },
];

const pedidosEmRisco = [
  {
    pedido: "#PO-9821",
    empresa: "Atlantic Trade SA",
    valor: "€ 428.900",
    impostos: "€ 62.150",
    status: "Bloqueado",
    risco: "alto",
  },
  {
    pedido: "#PO-9775",
    empresa: "AgroExport Lda",
    valor: "€ 189.300",
    impostos: "€ 21.840",
    status: "Em revisão",
    risco: "medio",
  },
  {
    pedido: "#PO-9752",
    empresa: "LogMed Solutions",
    valor: "€ 96.700",
    impostos: "€ 11.540",
    status: "Reprocessando",
    risco: "medio",
  },
  {
    pedido: "#PO-9730",
    empresa: "ViaMar Cargo",
    valor: "€ 255.400",
    impostos: "€ 33.110",
    status: "Em revisão",
    risco: "alto",
  },
  {
    pedido: "#PO-9719",
    empresa: "TechParts Intl",
    valor: "€ 142.800",
    impostos: "€ 18.420",
    status: "Sinalizado",
    risco: "baixo",
  },
];

const riscoOperacional = [
  { empresa: "Porto Global", pais: "BR", risco: "alto", motivo: "Divergência documental", impacto: "Embargo parcial" },
  { empresa: "Atlantic Trade SA", pais: "PT", risco: "medio", motivo: "Histórico de atrasos fiscais", impacto: "Auditoria contínua" },
  { empresa: "LogMed Solutions", pais: "AO", risco: "baixo", motivo: "Conformidade estável", impacto: "Monitoramento leve" },
  { empresa: "ViaMar Cargo", pais: "BR", risco: "alto", motivo: "Alertas repetidos de origem", impacto: "Análise reforçada" },
];

const transacoesSuspeitas = [
  { id: "#TX-78431", empresa: "Porto Global", pais: "BR", valor: "€ 42.500", risco: "alto", motivo: "Valor acima da média" },
  { id: "#TX-78390", empresa: "Atlantic Trade SA", pais: "PT", valor: "€ 18.200", risco: "medio", motivo: "Classificação NCM alterada" },
  { id: "#TX-78345", empresa: "ViaMar Cargo", pais: "BR", valor: "€ 27.950", risco: "alto", motivo: "Origem não verificada" },
  { id: "#TX-78288", empresa: "TechParts Intl", pais: "US", valor: "€ 9.670", risco: "baixo", motivo: "Documento pendente" },
  { id: "#TX-78210", empresa: "AgroExport Lda", pais: "AO", valor: "€ 15.340", risco: "medio", motivo: "CNPJ divergente" },
];

const relatorios = [
  {
    titulo: "Relatórios de Compliance",
    descricao: "Exportação de indicadores, pendências e evidências oficiais.",
    icon: FileText,
  },
  {
    titulo: "Logs de Auditoria",
    descricao: "Trilhas de auditoria, ações críticas e registros por perfil.",
    icon: History,
  },
  {
    titulo: "Histórico de Verificações",
    descricao: "Validações automáticas, revisões manuais e outcome fiscal.",
    icon: ScrollText,
  },
];

const statusStyles: Record<string, { label: string; className: string }> = {
  conforme: { label: "Conforme", className: "bg-success/15 text-success border-success/30" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning border-warning/30" },
  irregular: { label: "Irregular", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function AdminCompliance() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Painel do Administrador de Compliance</h1>
          <p className="text-muted-foreground">
            Monitoramento, validação e controle de conformidade fiscal, tributária e aduaneira.
          </p>
        </div>

        <div className="grid gap-3 bg-card border rounded-xl shadow-card p-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <Clock3 className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="30">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 90 dias</SelectItem>
                <SelectItem value="360">Últimos 12 meses</SelectItem>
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
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Categoria de risco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="alto">Alto risco</SelectItem>
                <SelectItem value="medio">Médio risco</SelectItem>
                <SelectItem value="baixo">Baixo risco</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="ativos">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de conformidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativos">Alertas ativos</SelectItem>
                <SelectItem value="conformes">Conformes</SelectItem>
                <SelectItem value="pendentes">Pendentes</SelectItem>
                <SelectItem value="irregulares">Irregulares</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Status Geral de Conformidade"
          value="92%"
          change="+3.4% vs período anterior"
          changeType="positive"
          icon={ShieldCheck}
          variant="success"
        />
        <StatCard
          title="Alertas Ativos"
          value="48"
          change="12 críticos"
          changeType="negative"
          icon={BellRing}
          variant="destructive"
        />
        <StatCard
          title="Documentos Expirados / Próximos"
          value="73"
          change="18 expiram em 7 dias"
          changeType="negative"
          icon={FileWarning}
          variant="warning"
        />
        <StatCard
          title="Transações sob Revisão"
          value="312"
          change="47 com risco elevado"
          changeType="negative"
          icon={ScanSearch}
          variant="default"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Mapa de Conformidade</CardTitle>
            <CardDescription>Empresas aprovadas, pendentes e rejeitadas</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={complianceDonutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {complianceDonutData.map((entry, index) => (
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
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              {complianceDonutData.map((item) => (
                <div key={item.name} className="rounded-lg border bg-muted/40 p-3">
                  <p className="text-muted-foreground">{item.name}</p>
                  <p className="text-2xl font-bold">{item.value}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Evolução dos Alertas de Não Conformidade</CardTitle>
              <CardDescription>Alertas abertos vs resolvidos</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <AlertTriangle className="w-4 h-4" />
              Tendência de alta controlada
            </Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={alertTrendData}>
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
                <Line type="monotone" dataKey="alertas" name="Alertas" stroke="hsl(var(--destructive))" strokeWidth={3} />
                <Line type="monotone" dataKey="resolvidos" name="Resolvidos" stroke="hsl(var(--success))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Distribuição de Risco por Categoria de Produto</CardTitle>
            <CardDescription>Categorias fiscais (NCM/HS Code)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={riskDistribution}>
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
                <Bar dataKey="risco" fill="hsl(var(--primary))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Resumo de Governança</CardTitle>
            <CardDescription>Prioridades e controles do ciclo fiscal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <BadgeCheck className="w-5 h-5 text-success" />
                <div>
                  <p className="font-semibold">Validação automática ativa</p>
                  <p className="text-sm text-muted-foreground">Cross-check com listas restritivas e NCM sensíveis</p>
                </div>
              </div>
              <Badge variant="secondary">24/7</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <BellRing className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Alertas priorizados</p>
                  <p className="text-sm text-muted-foreground">12 críticos aguardando validação</p>
                </div>
              </div>
              <Badge variant="outline" className="border-warning/40 text-warning">
                SLA 4h
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">Regras dinâmicas</p>
                  <p className="text-sm text-muted-foreground">Políticas adaptadas por país e HS code</p>
                </div>
              </div>
              <Badge variant="outline">Versão 3.2</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Painel de Documentos Críticos</CardTitle>
          <CardDescription>Documentos próximos de vencer ou com inconsistências</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>Tipo de Documento</TableHead>
                <TableHead>Data de Expiração</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documentosCriticos.map((item) => (
                <TableRow key={`${item.empresa}-${item.documento}`}>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.documento}</TableCell>
                  <TableCell>{new Date(item.expiracao).toLocaleDateString("pt-PT")}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[item.status].className} variant="outline">
                      {statusStyles[item.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Validar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Pedidos com Problemas de Compliance</CardTitle>
          <CardDescription>Pedidos com sinais fiscais ou tributários</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nº do pedido</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Impostos</TableHead>
                <TableHead>Status fiscal</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pedidosEmRisco.map((item) => (
                <TableRow key={item.pedido}>
                  <TableCell className="font-mono">{item.pedido}</TableCell>
                  <TableCell>{item.empresa}</TableCell>
                  <TableCell>{item.valor}</TableCell>
                  <TableCell>{item.impostos}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm">Analisar</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Mapa de Risco Operacional</CardTitle>
              <CardDescription>Empresas e corredores com maior exposição</CardDescription>
            </div>
            <Button variant="outline" size="sm">Filtros</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {riscoOperacional.map((item) => (
              <div
                key={`${item.empresa}-${item.pais}`}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-4"
              >
                <div className="space-y-1">
                  <p className="font-semibold">{item.empresa}</p>
                  <p className="text-sm text-muted-foreground">{item.pais} • {item.motivo}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={riscoStyles[item.risco].className} variant="outline">
                    {riscoStyles[item.risco].label} risco
                  </Badge>
                  <Badge variant="secondary">{item.impacto}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Transações Suspeitas</CardTitle>
              <CardDescription>Últimos registros sinalizados</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Ver tudo
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {transacoesSuspeitas.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border bg-muted/30 p-4"
              >
                <div>
                  <p className="font-semibold">{item.id}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.empresa} • {item.pais}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.motivo}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="font-semibold">{item.valor}</p>
                  <Badge className={riscoStyles[item.risco].className} variant="outline">
                    {riscoStyles[item.risco].label}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Relatórios e Auditoria</CardTitle>
          <CardDescription>Acesso rápido às trilhas e evidências de compliance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {relatorios.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="flex flex-col gap-3 rounded-xl border bg-muted/40 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.titulo}</p>
                      <p className="text-sm text-muted-foreground">{item.descricao}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Atualizado</Badge>
                    <Button variant="ghost" size="sm">
                      Acessar
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="text-sm text-muted-foreground">
        Painel institucional de compliance. Dados consolidados e prontos para auditorias governamentais.
      </div>
    </div>
  );
}
