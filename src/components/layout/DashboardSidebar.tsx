import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  DollarSign,
  Truck,
  Building2,
  Shield,
  FileText,
  Settings,
  MessageSquare,
  ChevronDown,
  ShieldCheck,
  Package,
  Ship,
  ShoppingCart,
  ScrollText,
  PiggyBank,
  ReceiptIndianRupee,
  Wallet2,
  Building,
  Calculator,
  BarChart3,
  FileBarChart,
  FileSpreadsheet,
  LifeBuoy,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const defaultMenuItems = [
  {
    title: "Dashboard Central",
    icon: LayoutDashboard,
    url: "/",
  },
  {
    title: "Decisão",
    icon: TrendingUp,
    url: "/decisao",
    subItems: [
      { title: "Desempenho Financeiro", url: "/decisao/financeiro" },
      { title: "Fiscal e Tributário", url: "/decisao/fiscal" },
      { title: "Riscos e Compliance", url: "/decisao/riscos" },
      { title: "Decisão Operacional", url: "/decisao/operacional" },
    ],
  },
  {
    title: "Fiscal e Financeiro",
    icon: DollarSign,
    url: "/fiscal",
    subItems: [
      { title: "Receita Fiscal", url: "/fiscal/receita" },
      { title: "Pagamentos e Taxas", url: "/fiscal/pagamentos" },
      { title: "Conformidade Fiscal", url: "/fiscal/conformidade" },
    ],
  },
  {
    title: "Gestão Operacional",
    icon: Truck,
    url: "/operacional",
    subItems: [
      { title: "Gestão de Embarques", url: "/operacional/embarques" },
      { title: "Gestão Logística", url: "/operacional/logistica" },
    ],
  },
  {
    title: "Empresas e Utilizadores",
    icon: Building2,
    url: "/empresas",
    subItems: [
      { title: "Empresas", url: "/empresas/lista" },
      { title: "Utilizadores", url: "/empresas/utilizadores" },
    ],
  },
  {
    title: "Auditoria e Risco",
    icon: Shield,
    url: "/auditoria",
  },
  {
    title: "Relatórios",
    icon: FileText,
    url: "/relatorios",
  },
  {
    title: "Configurações",
    icon: Settings,
    url: "/configuracoes",
  },
  {
    title: "Suporte",
    icon: MessageSquare,
    url: "/suporte",
  },
];

const adminComplianceMenu = [
  { title: "Dashboard de Compliance", icon: LayoutDashboard, url: "/admin/compliance" },
  { title: "Conformidade & Alertas", icon: ShieldCheck, url: "/admin/compliance/alertas" },
  { title: "Fiscal & Tributário", icon: FileText, url: "/admin/compliance/fiscal" },
  { title: "Transações & Pedidos", icon: ShoppingCart, url: "/admin/compliance/pedidos" },
  { title: "Empresas", icon: Building2, url: "/admin/compliance/empresas" },
  { title: "Produtos", icon: Package, url: "/admin/compliance/produtos" },
  { title: "Embarques", icon: Ship, url: "/admin/compliance/embarques" },
  { title: "Risco & Segurança", icon: Shield, url: "/admin/compliance/risco" },
  { title: "Relatórios", icon: FileText, url: "/admin/compliance/relatorios" },
  { title: "Auditoria", icon: ScrollText, url: "/admin/compliance/auditoria" },
  { title: "Configurações (Visão limitada)", icon: Settings, url: "/admin/compliance/configuracoes" },
  { title: "Suporte", icon: MessageSquare, url: "/admin/compliance/suporte" },
];

const adminFinanceiroMenu = [
  { title: "Dashboard Financeiro", icon: LayoutDashboard, url: "/admin/financeiro" },
  { title: "Arrecadação & Impostos", icon: ReceiptIndianRupee, url: "/admin/financeiro/arrecadacao" },
  { title: "Pagamentos", icon: Wallet2, url: "/admin/financeiro/pagamentos" },
  { title: "Faturas & Comprovativos", icon: FileSpreadsheet, url: "/admin/financeiro/faturas" },
  { title: "Empresas (Visão Financeira)", icon: Building, url: "/admin/financeiro/empresas" },
  { title: "Pedidos & Transações", icon: ShoppingCart, url: "/admin/financeiro/pedidos" },
  { title: "Análises Financeiras", icon: Calculator, url: "/admin/financeiro/analises" },
  { title: "Indicadores ESG", icon: BarChart3, url: "/admin/financeiro/esg" },
  { title: "Relatórios Financeiros", icon: FileBarChart, url: "/admin/financeiro/relatorios" },
  { title: "Auditoria Financeira", icon: ShieldCheck, url: "/admin/financeiro/auditoria" },
  { title: "Configurações (visão limitada)", icon: Settings, url: "/admin/financeiro/configuracoes" },
  { title: "Suporte", icon: LifeBuoy, url: "/admin/financeiro/suporte" },
];

export function DashboardSidebar() {
  const { open } = useSidebar();
  const location = useLocation();
  const isAdminCompliance = location.pathname.startsWith("/admin/compliance");
  const isAdminFinanceiro = location.pathname.startsWith("/admin/financeiro");

  const isActive = (url: string) => {
    if (url === "/") return location.pathname === "/";
    return location.pathname.startsWith(url);
  };

  const items = isAdminCompliance
    ? adminComplianceMenu
    : isAdminFinanceiro
      ? adminFinanceiroMenu
      : defaultMenuItems;

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent className="bg-sidebar">
        <div className="px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            {open && (
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground">Sistema Fiscal</h1>
                <p className="text-xs text-sidebar-foreground/60">Controle Central</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Navegação Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = isActive(item.url);
                
                if (item.subItems) {
                  return (
                    <Collapsible key={item.title} defaultOpen={active}>
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            className={active ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}
                          >
                            <item.icon className="w-4 h-4" />
                            {open && (
                              <>
                                <span>{item.title}</span>
                                <ChevronDown className="ml-auto w-4 h-4 transition-transform ui-open:rotate-180" />
                              </>
                            )}
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        {open && (
                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {item.subItems.map((subItem) => (
                                <SidebarMenuSubItem key={subItem.url}>
                                  <SidebarMenuSubButton asChild>
                                    <NavLink
                                      to={subItem.url}
                                      className={({ isActive }) =>
                                        isActive
                                          ? "bg-sidebar-accent/50 text-sidebar-primary"
                                          : "hover:bg-sidebar-accent/30"
                                      }
                                    >
                                      <span>{subItem.title}</span>
                                    </NavLink>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        )}
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={({ isActive }) =>
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "hover:bg-sidebar-accent/50"
                        }
                      >
                        <item.icon className="w-4 h-4" />
                        {open && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
