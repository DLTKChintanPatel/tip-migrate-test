import { BaseDTO } from '../dto/baseDTO.model';
import { GetAgentMaintenanceGridGenericDataDTO } from '../dto/getAgentMaintenanceGridGenericDataDTO.model';
export interface GetAgentMaintenanceGridDataResponseDTO extends BaseDTO {
    gridData?: GetAgentMaintenanceGridGenericDataDTO;
    totalCount?: number;
}