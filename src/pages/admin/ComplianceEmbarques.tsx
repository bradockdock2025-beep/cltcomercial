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
  Globe2,
  Layers,
  MapPin,
  PackageSearch,
  Ship,
  Shield,
  TimerReset,
  Truck,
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

const tendenciaEmbarques = [
  { mes: "Jan", sinalizados: 42, conformes: 168 },
  { mes: "Fev", sinalizados: 51, conformes: 181 },
  { mes: "Mar", sinalizados: 48, conformes: 194 },
  { mes: "Abr", sinalizados: 55, conformes: 205 },
  { mes: "Mai", sinalizados: 52, conformes: 218 },
  { mes: "Jun", sinalizados: 49, conformes: 226 },
];

const riscoPorRota = [
  { rota: "BR → PT", risco: 14, volume: 62 },
  { rota: "BR → US", risco: 11, volume: 55 },
  { rota: "AO → PT", risco: 9, volume: 41 },
  { rota: "US → BR", risco: 8, volume: 38 },
  { rota: "CN → BR", risco: 15, volume: 44 },
];

const embarquesCriticos = [
  { id: "#SH-9821", empresa: "Atlantic Trade SA", origem: "Santos, BR", destino: "Lisboa, PT", status: "Retido", risco: "alto", motivo: "Falta de certificado de origem" },
  { id: "#SH-9799", empresa: "Porto Global", origem: "Shanghai, CN", destino: "Rio, BR", status: "Aduana", risco: "alto", motivo: "Análise de valor declarado" },
  { id: "#SH-9785", empresa: "LogMed Solutions", origem: "Luanda, AO", destino: "Porto, PT", status: "Inspeção", risco: "medio", motivo: "NCM divergente" },
  { id: "#SH-9768", empresa: "ViaMar Cargo", origem: "Miami, US", destino: "São Paulo, BR", status: "Documental", risco: "medio", motivo: "Seguro aduaneiro pendente" },
  { id: "#SH-9750", empresa: "TechParts Intl", origem: "Hamburgo, DE", destino: "Recife, BR", status: "Liberado c/ ressalva", risco: "baixo", motivo: "Verificação de licença concluída" },
];

const operadoras = [
  { nome: "DHL Express", onTime: 96, sinalizados: 6, risco: "baixo" },
  { nome: "FedEx International", onTime: 94, sinalizados: 9, risco: "medio" },
  { nome: "Maersk Logistics", onTime: 92, sinalizados: 11, risco: "medio" },
  { nome: "Transportes Rápidos SA", onTime: 90, sinalizados: 14, risco: "alto" },
  { nome: "Express Cargo", onTime: 95, sinalizados: 7, risco: "baixo" },
];

const riscoStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function ComplianceEmbarques() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Embarques</h1>
          <p className="text-muted-foreground">
            Monitoramento de embarques com sinalização fiscal/aduaneira, rotas críticas e SLA de liberação.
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
                <SelectItem value="cn">China</SelectItem>
                <SelectItem value="us">EUA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Destino" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="br">Brasil</SelectItem>
                <SelectItem value="pt">Portugal</SelectItem>
                <SelectItem value="ao">Angola</SelectItem>
                <SelectItem value="us">EUA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="risco">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status de risco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="risco">Em risco</SelectItem>
                <SelectItem value="liberados">Liberados</SelectItem>
                <SelectItem value="aduana">Em aduana</SelectItem>
                <SelectItem value="retidos">Retidos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Embarques sinalizados"
          value="55"
          change="+6 vs período anterior"
          changeType="negative"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Embarques conformes"
          value="226"
          change="+4.2% vs mês anterior"
          changeType="positive"
          icon={BadgeCheck}
          variant="success"
        />
        <StatCard
          title="SLA médio de liberação"
          value="7h 15m"
          change="-30m vs semana passada"
          changeType="positive"
          icon={TimerReset}
          variant="default"
        />
        <StatCard
          title="Retidos em aduana"
          value="14"
          change="8 rotas críticas"
          changeType="negative"
          icon={Ship}
          variant="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução de Embarques Sinalizados</CardTitle>
            <CardDescription>Sinalizados vs conformes por mês</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={tendenciaEmbarques}>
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
            <CardTitle>Risco por Rota</CardTitle>
            <CardDescription>Rotas com maior volume e sinalização</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={riscoPorRota}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="rota" stroke="hsl(var(--muted-foreground))" />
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
          <CardTitle>Embarques Críticos</CardTitle>
          <CardDescription>Rotas com bloqueio ou revisão aduaneira</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Origem</TableHead>
                <TableHead>Destino</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {embarquesCriticos.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-sm">{item.id}</TableCell>
                  <TableCell className="font-medium">{item.empresa}</TableCell>
                  <TableCell>{item.origem}</TableCell>
                  <TableCell>{item.destino}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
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
            <CardTitle>Operadoras de Transporte</CardTitle>
            <CardDescription>Performance de SLA e sinalizações por operador</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Truck className="w-4 h-4" />
            Monitorado
          </Badge>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Operadora</TableHead>
                <TableHead>On-time</TableHead>
                <TableHead>Sinalizados</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {operadoras.map((item) => (
                <TableRow key={item.nome}>
                  <TableCell className="font-medium">{item.nome}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.onTime}%</Badge>
                  </TableCell>
                  <TableCell>{item.sinalizados}</TableCell>
                  <TableCell>
                    <Badge className={riscoStyles[item.risco].className} variant="outline">
                      {riscoStyles[item.risco].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm">Detalhar</Button>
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
