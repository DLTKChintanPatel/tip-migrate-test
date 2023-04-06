import { BaseDTO } from '../dto/baseDTO.model';
import { SFEDashboardNcActivityDataDTO } from '../dto/sFEDashboardNcActivityDataDTO.model';
export interface SFEDashboardNcActivityResponseDTO extends BaseDTO {
    sfeNcActivityDataList?: SFEDashboardNcActivityDataDTO[];
}