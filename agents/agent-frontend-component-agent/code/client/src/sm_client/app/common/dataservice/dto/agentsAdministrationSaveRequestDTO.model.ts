import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { AgentAdministrationDTO } from '../dto/agentAdministrationDTO.model';
export interface AgentsAdministrationSaveRequestDTO extends BaseRequestDTO {
    agentAdministrationInfoList?: AgentAdministrationDTO[];
}