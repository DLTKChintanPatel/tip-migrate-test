import { DashBoardSummaryDTO } from '../dto/dashBoardSummaryDTO.model';
export interface DashboardSummaryBySupplierDTO {
    supplier?: string;
    supplierName?: string;
    businessUnit?: string;
    siteCode?: string;
    chartId?: number;
    qualDelSummary?: DashBoardSummaryDTO[];
}