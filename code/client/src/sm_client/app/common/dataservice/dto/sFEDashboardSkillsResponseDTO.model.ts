import { BaseDTO } from '../dto/baseDTO.model';
import { SFEDashboardSkillsDataDTO } from '../dto/sFEDashboardSkillsDataDTO.model';
export interface SFEDashboardSkillsResponseDTO extends BaseDTO {
    sfeSkillsDataList?: SFEDashboardSkillsDataDTO[];
}