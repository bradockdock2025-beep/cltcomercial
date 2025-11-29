import { Calendar, Globe, Layers, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DashboardFilters() {
  return (
    <div className="flex flex-wrap gap-3 items-center bg-card p-4 rounded-xl border shadow-card">
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <Select defaultValue="30">
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Período" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Últimos 7 dias</SelectItem>
            <SelectItem value="30">Últimos 30 dias</SelectItem>
            <SelectItem value="90">Últimos 3 meses</SelectItem>
            <SelectItem value="365">Último ano</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-muted-foreground" />
        <Select defaultValue="all">
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="País" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os países</SelectItem>
            <SelectItem value="pt">Portugal</SelectItem>
            <SelectItem value="br">Brasil</SelectItem>
            <SelectItem value="ao">Angola</SelectItem>
            <SelectItem value="mz">Moçambique</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Layers className="w-4 h-4 text-muted-foreground" />
        <Select defaultValue="all">
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="food">Alimentos</SelectItem>
            <SelectItem value="tech">Tecnologia</SelectItem>
            <SelectItem value="pharma">Farmacêutico</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Truck className="w-4 h-4 text-muted-foreground" />
        <Select defaultValue="all">
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Operador" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="op1">DHL Express</SelectItem>
            <SelectItem value="op2">FedEx</SelectItem>
            <SelectItem value="op3">Transportes Rápidos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" className="ml-auto">
        Limpar Filtros
      </Button>
    </div>
  );
}
