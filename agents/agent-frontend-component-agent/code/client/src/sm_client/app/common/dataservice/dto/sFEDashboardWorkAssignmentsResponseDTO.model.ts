import { BaseDTO } from '../dto/baseDTO.model';
import { SFEDashboardWorkAssignmentsDataDTO } from '../dto/sFEDashboardWorkAssignmentsDataDTO.model';
export interface SFEDashboardWorkAssignmentsResponseDTO extends BaseDTO {
    sfeWorkAssignmentsDataList?: SFEDashboardWorkAssignmentsDataDTO[];
}