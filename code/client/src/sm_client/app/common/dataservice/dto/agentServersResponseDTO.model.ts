import { BaseDTO } from '../dto/baseDTO.model';
export interface AgentServersResponseDTO extends BaseDTO {
    agentServers?: string[];
}