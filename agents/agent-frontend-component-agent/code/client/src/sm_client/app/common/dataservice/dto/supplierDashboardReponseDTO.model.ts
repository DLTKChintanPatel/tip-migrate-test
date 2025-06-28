import { BaseDTO } from '../dto/baseDTO.model';
import { DashboardSummaryBySupplierDTO } from '../dto/dashboardSummaryBySupplierDTO.model';
export interface SupplierDashboardReponseDTO extends BaseDTO {
    ratingSummary?: DashboardSummaryBySupplierDTO[];
    endYearDeliveryChart?: number;
    endMonthDeliveryChart?: number;
    endYearQualityChart?: number;
    endMonthQualityChart?: number;
    showQualityChart?: string;
    showDeliveryChart?: string;
}