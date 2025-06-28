import { BaseDTO } from '../dto/baseDTO.model';
import { DashboardTrendDataDTO } from '../dto/dashboardTrendDataDTO.model';
export interface DashboardTrendDataListResponseDTO extends BaseDTO {
    trendDataList?: DashboardTrendDataDTO[];
}