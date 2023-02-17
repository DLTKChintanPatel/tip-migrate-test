import { BaseDTO } from '../dto/baseDTO.model';
import { AgentAdministrationDTO } from '../dto/agentAdministrationDTO.model';
export interface AgentsAdministrationResponseDTO extends BaseDTO {
    agentAdministrationInfoList?: AgentAdministrationDTO[];
}