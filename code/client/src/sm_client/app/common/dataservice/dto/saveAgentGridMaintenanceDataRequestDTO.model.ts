import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GetAgentMaintenanceGridGenericDataDTO } from '../dto/getAgentMaintenanceGridGenericDataDTO.model';
export interface SaveAgentGridMaintenanceDataRequestDTO extends BaseRequestDTO {
    savedOrUpdatedObj?: GetAgentMaintenanceGridGenericDataDTO;
    agentType?: string;
}