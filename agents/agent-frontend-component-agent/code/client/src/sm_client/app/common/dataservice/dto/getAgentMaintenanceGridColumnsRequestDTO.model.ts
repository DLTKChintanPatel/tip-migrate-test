import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetAgentMaintenanceGridColumnsRequestDTO extends BaseRequestDTO {
    agentType?: string;
    hostMrpType?: string;
    boundType?: string;
}