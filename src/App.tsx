import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import Index from "./pages/Index";
import DesempenhoFinanceiro from "./pages/decisao/DesempenhoFinanceiro";
import FiscalTributario from "./pages/decisao/FiscalTributario";
import RiscosCompliance from "./pages/decisao/RiscosCompliance";
import DecisaoOperacional from "./pages/decisao/DecisaoOperacional";
import ReceitaFiscal from "./pages/fiscal/ReceitaFiscal";
import PagamentosTaxas from "./pages/fiscal/PagamentosTaxas";
import ConformidadeFiscal from "./pages/fiscal/ConformidadeFiscal";
import GestaoEmbarques from "./pages/operacional/GestaoEmbarques";
import GestaoLogistica from "./pages/operacional/GestaoLogistica";
import AdminCompliance from "./pages/admin/AdminCompliance";
import ComplianceAlertas from "./pages/admin/ComplianceAlertas";
import ComplianceFiscal from "./pages/admin/ComplianceFiscal";
import ComplianceEmpresas from "./pages/admin/ComplianceEmpresas";
import CompliancePedidos from "./pages/admin/CompliancePedidos";
import ComplianceProdutos from "./pages/admin/ComplianceProdutos";
import ComplianceEmbarques from "./pages/admin/ComplianceEmbarques";
import ComplianceRisco from "./pages/admin/ComplianceRisco";
import ComplianceRelatorios from "./pages/admin/ComplianceRelatorios";
import ComplianceAuditoria from "./pages/admin/ComplianceAuditoria";
import ComplianceConfiguracoes from "./pages/admin/ComplianceConfiguracoes";
import FinanceiroEsg from "./pages/admin/FinanceiroEsg";
import FinanceiroArrecadacao from "./pages/admin/FinanceiroArrecadacao";
import FinanceiroPagamentos from "./pages/admin/FinanceiroPagamentos";
import FinanceiroFaturas from "./pages/admin/FinanceiroFaturas";
import FinanceiroEmpresas from "./pages/admin/FinanceiroEmpresas";
import FinanceiroPedidos from "./pages/admin/FinanceiroPedidos";
import FinanceiroAnalises from "./pages/admin/FinanceiroAnalises";
import FinanceiroEsgIndicadores from "./pages/admin/FinanceiroEsgIndicadores";
import FinanceiroAuditoria from "./pages/admin/FinanceiroAuditoria";
import FinanceiroConfiguracoes from "./pages/admin/FinanceiroConfiguracoes";
import FinanceiroRelatorios from "./pages/admin/FinanceiroRelatorios";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Index />} />
            <Route path="decisao/financeiro" element={<DesempenhoFinanceiro />} />
            <Route path="decisao/fiscal" element={<FiscalTributario />} />
            <Route path="decisao/riscos" element={<RiscosCompliance />} />
            <Route path="decisao/operacional" element={<DecisaoOperacional />} />
            <Route path="fiscal/receita" element={<ReceitaFiscal />} />
            <Route path="fiscal/pagamentos" element={<PagamentosTaxas />} />
            <Route path="fiscal/conformidade" element={<ConformidadeFiscal />} />
            <Route path="operacional/embarques" element={<GestaoEmbarques />} />
            <Route path="operacional/logistica" element={<GestaoLogistica />} />
            <Route path="admin/compliance" element={<AdminCompliance />} />
            <Route path="admin/compliance/alertas" element={<ComplianceAlertas />} />
            <Route path="admin/compliance/fiscal" element={<ComplianceFiscal />} />
            <Route path="admin/compliance/empresas" element={<ComplianceEmpresas />} />
            <Route path="admin/compliance/pedidos" element={<CompliancePedidos />} />
            <Route path="admin/compliance/produtos" element={<ComplianceProdutos />} />
            <Route path="admin/compliance/embarques" element={<ComplianceEmbarques />} />
            <Route path="admin/compliance/risco" element={<ComplianceRisco />} />
            <Route path="admin/compliance/relatorios" element={<ComplianceRelatorios />} />
            <Route path="admin/compliance/auditoria" element={<ComplianceAuditoria />} />
            <Route path="admin/compliance/configuracoes" element={<ComplianceConfiguracoes />} />
            <Route path="admin/financeiro" element={<FinanceiroEsg />} />
            <Route path="admin/financeiro/arrecadacao" element={<FinanceiroArrecadacao />} />
            <Route path="admin/financeiro/pagamentos" element={<FinanceiroPagamentos />} />
            <Route path="admin/financeiro/faturas" element={<FinanceiroFaturas />} />
            <Route path="admin/financeiro/empresas" element={<FinanceiroEmpresas />} />
            <Route path="admin/financeiro/analises" element={<FinanceiroAnalises />} />
            <Route path="admin/financeiro/esg" element={<FinanceiroEsgIndicadores />} />
            <Route path="admin/financeiro/auditoria" element={<FinanceiroAuditoria />} />
            <Route path="admin/financeiro/configuracoes" element={<FinanceiroConfiguracoes />} />
            <Route path="admin/financeiro/relatorios" element={<FinanceiroRelatorios />} />
            <Route path="admin/financeiro/pedidos" element={<FinanceiroPedidos />} />
            <Route path="admin/financeiro/*" element={<FinanceiroEsg />} />
            <Route path="admin/compliance/*" element={<AdminCompliance />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
