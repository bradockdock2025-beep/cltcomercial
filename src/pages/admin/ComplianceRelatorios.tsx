import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ArrowDownToLine,
  BarChart,
  CalendarClock,
  CheckCircle2,
  FileChartColumn,
  FileCode,
  FileSearch,
  FileSpreadsheet,
  FolderLock,
  History,
  PieChart,
  ShieldCheck,
} from "lucide-react";

const relatoriosDisponiveis = [
  {
    titulo: "Relatório de Conformidade Fiscal",
    descricao: "Taxa de conformidade, pendências e documentos críticos.",
    tipo: "PDF",
    atualizado: "2024-11-29",
    sla: "Diário",
  },
  {
    titulo: "Alertas e SLA de Resolução",
    descricao: "Alertas críticos, média de SLA e fila de priorização.",
    tipo: "PDF",
    atualizado: "2024-11-29",
    sla: "Diário",
  },
  {
    titulo: "Pedidos e Transações em Risco",
    descricao: "Pedidos sinalizados, categorias e origem/destino.",
    tipo: "XLSX",
    atualizado: "2024-11-28",
    sla: "Semanal",
  },
  {
    titulo: "Inventário de Produtos Sensíveis",
    descricao: "Itens por HS/NCM, bloqueios e status de liberação.",
    tipo: "XLSX",
    atualizado: "2024-11-28",
    sla: "Semanal",
  },
  {
    titulo: "Trilhas de Auditoria",
    descricao: "Eventos de auditoria, usuários e impacto.",
    tipo: "CSV",
    atualizado: "2024-11-27",
    sla: "Semanal",
  },
];

const auditorias = [
  { id: "#AUD-1205", data: "2024-11-29 10:25", usuario: "Administrador", acao: "Download de relatório fiscal", severidade: "baixo" },
  { id: "#AUD-1204", data: "2024-11-29 09:10", usuario: "Auditor Gov", acao: "Acesso a trilhas de auditoria", severidade: "medio" },
  { id: "#AUD-1203", data: "2024-11-28 18:45", usuario: "Compliance Lead", acao: "Exportação de incidentes de risco", severidade: "medio" },
  { id: "#AUD-1202", data: "2024-11-28 15:32", usuario: "Administrador", acao: "Atualização de política HS Code", severidade: "alto" },
  { id: "#AUD-1201", data: "2024-11-28 11:05", usuario: "Operador Fiscal", acao: "Envio de evidência documental", severidade: "baixo" },
];

const trilhas = [
  { recurso: "Regras de HS Code", versao: "3.2", status: "Ativo", atualizado: "2024-11-28" },
  { recurso: "Lista de países sensíveis", versao: "3.4", status: "Ativo", atualizado: "2024-11-27" },
  { recurso: "Workflow de auditoria", versao: "2.1", status: "Revisão", atualizado: "2024-11-26" },
  { recurso: "SLA de resposta crítica", versao: "1.5", status: "Ativo", atualizado: "2024-11-25" },
];

const severidadeStyles: Record<string, { label: string; className: string }> = {
  baixo: { label: "Baixo", className: "bg-success/15 text-success border-success/30" },
  medio: { label: "Médio", className: "bg-warning/15 text-warning border-warning/30" },
  alto: { label: "Alto", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

export default function ComplianceRelatorios() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios e Auditoria</h1>
          <p className="text-muted-foreground">Downloads oficiais, trilhas de auditoria e evidências de compliance.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-2">
            <CalendarClock className="w-4 h-4" />
            Atualizado diariamente
          </Badge>
          <Badge variant="outline" className="gap-2">
            <FolderLock className="w-4 h-4" />
            Acesso controlado
          </Badge>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Relatórios Disponíveis</CardTitle>
            <CardDescription>Exportação rápida em PDF/XLSX/CSV</CardDescription>
          </div>
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowDownToLine className="w-4 h-4" />
            Baixar todos
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {relatoriosDisponiveis.map((item) => (
            <div key={item.titulo} className="rounded-xl border bg-muted/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                    <FileChartColumn className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{item.titulo}</p>
                    <p className="text-sm text-muted-foreground">{item.descricao}</p>
                  </div>
                </div>
                <Badge variant="outline">{item.tipo}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Atualizado: {new Date(item.atualizado).toLocaleDateString("pt-PT")}</span>
                <span>{item.sla}</span>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1">Download</Button>
                <Button size="sm" variant="outline" className="flex-1">Ver online</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Trilhas de Auditoria</CardTitle>
            <CardDescription>Ações críticas, usuários e severidade</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Ação</TableHead>
                  <TableHead>Severidade</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditorias.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.id}</TableCell>
                    <TableCell>{item.data}</TableCell>
                    <TableCell className="font-medium">{item.usuario}</TableCell>
                    <TableCell>{item.acao}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={severidadeStyles[item.severidade].className}>
                        {severidadeStyles[item.severidade].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline">
                        Detalhar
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
            <CardTitle>Indicadores de Exportação</CardTitle>
            <CardDescription>Downloads e saúde dos relatórios</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <BarChart className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">Downloads na semana</p>
                  <p className="text-sm text-muted-foreground">+182 relatórios</p>
                </div>
              </div>
              <Badge variant="secondary">+18%</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <PieChart className="w-5 h-5 text-success" />
                <div>
                  <p className="font-semibold">Integridade dos dados</p>
                  <p className="text-sm text-muted-foreground">Validação concluída</p>
                </div>
              </div>
              <Badge variant="secondary">OK</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Relatórios XLSX</p>
                  <p className="text-sm text-muted-foreground">Conversão otimizada</p>
                </div>
              </div>
              <Badge variant="outline">SLA 2h</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold">APIs de exportação</p>
                  <p className="text-sm text-muted-foreground">Sem falhas registradas</p>
                </div>
              </div>
              <Badge variant="secondary">100%</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Histórico de Releases</CardTitle>
              <CardDescription>Versões e status de políticas</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <History className="w-4 h-4" />
              Últimos 30 dias
            </Badge>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recurso</TableHead>
                  <TableHead>Versão</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Atualizado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trilhas.map((item) => (
                  <TableRow key={item.recurso}>
                    <TableCell className="font-medium">{item.recurso}</TableCell>
                    <TableCell>{item.versao}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(item.atualizado).toLocaleDateString("pt-PT")}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle>Checklist de Exportação</CardTitle>
              <CardDescription>Pronto para envio a autoridades</CardDescription>
            </div>
            <Badge variant="secondary" className="gap-2">
              <ShieldCheck className="w-4 h-4" />
              Compliance ready
            </Badge>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <div>
                  <p className="font-semibold">Evidências assinadas</p>
                  <p className="text-sm text-muted-foreground">Logs e hashes validados</p>
                </div>
              </div>
              <Badge variant="secondary">OK</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">Assinatura digital</p>
                  <p className="text-sm text-muted-foreground">Pronta para PDF e CSV</p>
                </div>
              </div>
              <Badge variant="outline">Pronto</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <FileSearch className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Anexo de evidências</p>
                  <p className="text-sm text-muted-foreground">Documentos carregados</p>
                </div>
              </div>
              <Badge variant="secondary">OK</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <FolderLock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold">Controle de acesso</p>
                  <p className="text-sm text-muted-foreground">RBAC aplicado</p>
                </div>
              </div>
              <Badge variant="secondary">OK</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
