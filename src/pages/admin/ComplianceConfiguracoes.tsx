import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  BellRing,
  Globe2,
  KeyRound,
  Lock,
  Mail,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  TabletSmartphone,
} from "lucide-react";

const integrações = [
  { nome: "SEFAZ / Receita", status: "Ativa", tipo: "Fiscal", chave: "••••-SEF-9821" },
  { nome: "Portal Aduaneiro", status: "Ativa", tipo: "Aduana", chave: "••••-ADU-4410" },
  { nome: "Sanitário / MAPA", status: "Pendente", tipo: "Sanitário", chave: "Aguardando token" },
  { nome: "Analytics Externo", status: "Ativa", tipo: "Relatórios", chave: "••••-ANL-2209" },
];

const politicas = [
  { nome: "Regras HS/NCM Sensíveis", versao: "3.2", status: "Ativa" },
  { nome: "Lista de Países Restritos", versao: "3.4", status: "Ativa" },
  { nome: "SLA de Alertas Críticos", versao: "1.5", status: "Ativa" },
  { nome: "Workflow de Auditoria", versao: "2.1", status: "Revisão" },
];

export default function ComplianceConfiguracoes() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configurações (Visão limitada)</h1>
          <p className="text-muted-foreground">
            Parâmetros essenciais de segurança, notificações e integrações do perfil Admin Compliance.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-2">
            <ShieldCheck className="w-4 h-4" />
            Controles aplicados
          </Badge>
          <Badge variant="outline" className="gap-2">
            <Lock className="w-4 h-4" />
            Apenas ajustes autorizados
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Segurança e Acesso</CardTitle>
            <CardDescription>Políticas de MFA, sessão e domínios confiáveis</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">MFA obrigatório</p>
                  <p className="text-sm text-muted-foreground">Aplicado para administradores e auditores</p>
                </div>
              </div>
              <Switch checked aria-readonly />
            </div>

            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-3">
                <TabletSmartphone className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Controle de sessão</p>
                  <p className="text-sm text-muted-foreground">Logout automático após 30 minutos</p>
                </div>
              </div>
              <Switch checked aria-readonly />
            </div>

            <div className="grid gap-3 rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-3">
                <Globe2 className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold">Domínios confiáveis</p>
                  <p className="text-sm text-muted-foreground">Restrições de origem para acessos externos</p>
                </div>
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                <div className="space-y-1">
                  <Label>Domínio primário</Label>
                  <Input defaultValue="compliance.gov.br" readOnly />
                </div>
                <div className="space-y-1">
                  <Label>Domínio secundário</Label>
                  <Input defaultValue="auditoria.gov.br" readOnly />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Notificações</CardTitle>
            <CardDescription>Alertas e resumo operacional</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <BellRing className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Alertas críticos (push/email)</p>
                  <p className="text-sm text-muted-foreground">SLA de resposta 4h</p>
                </div>
              </div>
              <Switch checked aria-readonly />
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">Resumo diário</p>
                  <p className="text-sm text-muted-foreground">KPIs e trilhas de auditoria</p>
                </div>
              </div>
              <Switch checked aria-readonly />
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-success" />
                <div>
                  <p className="font-semibold">Insights automáticos</p>
                  <p className="text-sm text-muted-foreground">Regras dinâmicas e recomendações</p>
                </div>
              </div>
              <Switch aria-readonly />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Integrações Oficiais</CardTitle>
            <CardDescription>Tokens e status de conectividade</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {integrações.map((item) => (
              <div
                key={item.nome}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-3"
              >
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold">{item.nome}</p>
                    <p className="text-sm text-muted-foreground">{item.tipo} • {item.chave}</p>
                  </div>
                </div>
                <Badge variant={item.status === "Ativa" ? "secondary" : "outline"}>
                  {item.status}
                </Badge>
              </div>
            ))}
            <div className="flex gap-2">
              <Button className="flex-1">Atualizar tokens</Button>
              <Button variant="outline" className="flex-1">Testar conexões</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Políticas e Regras</CardTitle>
            <CardDescription>Versões aplicadas ao perfil</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {politicas.map((item) => (
              <div
                key={item.nome}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-3"
              >
                <div>
                  <p className="font-semibold">{item.nome}</p>
                  <p className="text-sm text-muted-foreground">Versão {item.versao}</p>
                </div>
                <Badge variant={item.status === "Ativa" ? "secondary" : "outline"}>
                  {item.status}
                </Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full">Ver histórico de versões</Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Permissões do Perfil</CardTitle>
            <CardDescription>Visão limitada do Admin Compliance</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Shield className="w-4 h-4" />
            RBAC aplicado
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Visualizar alertas e risco
            </p>
            <p className="text-sm text-muted-foreground">Acesso completo às páginas de alertas, risco e auditoria.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Aprovar documentos
            </p>
            <p className="text-sm text-muted-foreground">Validação de documentos críticos e evidências.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Baixar relatórios
            </p>
            <p className="text-sm text-muted-foreground">Exportação de relatórios PDF/XLSX/CSV.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Ajustes limitados
            </p>
            <p className="text-sm text-muted-foreground">Configurações básicas de segurança e notificações.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Sem acesso financeiro
            </p>
            <p className="text-sm text-muted-foreground">Alterações financeiras bloqueadas por política.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Sem gestão de utilizadores
            </p>
            <p className="text-sm text-muted-foreground">Criação/remoção de contas não habilitada neste perfil.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
