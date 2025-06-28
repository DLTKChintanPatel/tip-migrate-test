import { BaseDTO } from '../dto/baseDTO.model';
import { SFEDashboardOperatorDataDTO } from '../dto/sFEDashboardOperatorDataDTO.model';
export interface SFEDashboardOperatorResponseDTO extends BaseDTO {
    sfeOperatorDataList?: SFEDashboardOperatorDataDTO[];
}