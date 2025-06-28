import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChangeAgentStatusRequestDTO extends BaseRequestDTO {
    agentStatusPk?: number;
    status?: string;
    scheduleType?: string;
    scheduleInterval?: string;
    mrpType?: string;
}