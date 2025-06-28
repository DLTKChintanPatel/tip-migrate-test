import { BaseDTO } from '../dto/baseDTO.model';
import { DashboardResponseDTO } from '../dto/dashboardResponseDTO.model';
export interface ChartDTO extends BaseDTO {
    userType?: string;
    prefDetails?: DashboardResponseDTO[];
}