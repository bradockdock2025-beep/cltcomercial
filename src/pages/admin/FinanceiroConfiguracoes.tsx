import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  BellRing,
  FileCheck,
  Globe2,
  KeyRound,
  Lock,
  Mail,
  Receipt,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  TabletSmartphone,
} from "lucide-react";

const integracoes = [
  { nome: "SEFAZ / Receita", status: "Ativa", tipo: "Fiscal", chave: "••••-SEF-9821" },
  { nome: "Portal Aduaneiro", status: "Ativa", tipo: "Aduana", chave: "••••-ADU-4410" },
  { nome: "Bancos / Pagamentos", status: "Ativa", tipo: "Financeiro", chave: "••••-BNK-9981" },
  { nome: "Analytics Externo", status: "Pendente", tipo: "Relatórios", chave: "Aguardando token" },
];

const politicas = [
  { nome: "Regras fiscais sensíveis", versao: "3.2", status: "Ativa" },
  { nome: "SLA de pagamentos", versao: "1.9", status: "Ativa" },
  { nome: "Workflow de auditoria financeira", versao: "2.1", status: "Revisão" },
  { nome: "Checklist de faturas", versao: "1.4", status: "Ativa" },
];

export default function FinanceiroConfiguracoes() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configurações Financeiras (Visão limitada)</h1>
          <p className="text-muted-foreground">
            Controles essenciais de segurança, notificações e integrações do perfil Admin Financeiro/ESG.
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
                  <p className="text-sm text-muted-foreground">Aplicado a administradores financeiros</p>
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
                  <Input defaultValue="financeiro.gov.br" readOnly />
                </div>
                <div className="space-y-1">
                  <Label>Domínio secundário</Label>
                  <Input defaultValue="esg.gov.br" readOnly />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Notificações</CardTitle>
            <CardDescription>Alertas financeiros e resumo ESG</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <BellRing className="w-5 h-5 text-warning" />
                <div>
                  <p className="font-semibold">Alertas críticos (push/email)</p>
                  <p className="text-sm text-muted-foreground">Pagamentos, arrecadação e ESG</p>
                </div>
              </div>
              <Switch checked aria-readonly />
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-semibold">Resumo diário</p>
                  <p className="text-sm text-muted-foreground">KPIs financeiros e trilhas</p>
                </div>
              </div>
              <Switch checked aria-readonly />
            </div>
            <div className="flex items-center justify-between rounded-lg border bg-muted/40 p-3">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-success" />
                <div>
                  <p className="font-semibold">Alertas de segurança</p>
                  <p className="text-sm text-muted-foreground">Acessos sensíveis e bloqueios</p>
                </div>
              </div>
              <Switch checked aria-readonly />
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
            {integracoes.map((item) => (
              <div
                key={item.nome}
                className="flex items-center justify-between rounded-lg border bg-muted/40 p-3"
              >
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold">{item.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.tipo} • {item.chave}
                    </p>
                  </div>
                </div>
                <Badge variant={item.status === "Ativa" ? "secondary" : "outline"}>
                  {item.status}
                </Badge>
              </div>
            ))}
            <div className="flex gap-2">
              <Button className="flex-1">Atualizar tokens</Button>
              <Button variant="outline" className="flex-1">
                Testar conexões
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Políticas e Regras</CardTitle>
            <CardDescription>Versões aplicadas ao perfil financeiro</CardDescription>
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
            <Button variant="outline" className="w-full">
              Ver histórico de versões
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Parâmetros de Faturas e Pagamentos</CardTitle>
            <CardDescription>Regras básicas e SLA</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-2">
            <Receipt className="w-4 h-4" />
            Financeiro
          </Badge>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-success" />
              SLA de validação
            </p>
            <p className="text-sm text-muted-foreground">Metas atingidas em 92% das faturas</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              Assinatura digital
            </p>
            <p className="text-sm text-muted-foreground">Obrigatória para PDFs e CSVs</p>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Permissões do Perfil</CardTitle>
          <CardDescription>Visão limitada do Admin Financeiro / ESG</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Visualizar arrecadação e impostos
            </p>
            <p className="text-sm text-muted-foreground">Acesso completo às páginas financeiras e ESG.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Aprovar faturas e pagamentos
            </p>
            <p className="text-sm text-muted-foreground">Validação de faturas, comprovantes e tokens.</p>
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
              Sem gestão de utilizadores
            </p>
            <p className="text-sm text-muted-foreground">Criação/remoção de contas não habilitada neste perfil.</p>
          </div>
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <p className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              Sem alterações de alíquotas críticas
            </p>
            <p className="text-sm text-muted-foreground">Mudanças de taxa exigem aprovação de auditor.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
