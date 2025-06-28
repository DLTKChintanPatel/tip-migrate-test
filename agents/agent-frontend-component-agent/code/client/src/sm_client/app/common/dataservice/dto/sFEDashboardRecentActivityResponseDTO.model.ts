import { BaseDTO } from '../dto/baseDTO.model';
import { SFEDashboardRecentActivityDataDTO } from '../dto/sFEDashboardRecentActivityDataDTO.model';
export interface SFEDashboardRecentActivityResponseDTO extends BaseDTO {
    sfeRecentActivityDataList?: SFEDashboardRecentActivityDataDTO[];
}