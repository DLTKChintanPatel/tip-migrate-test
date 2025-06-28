import { BaseDTO } from '../dto/baseDTO.model';
import { AgentInfoDTO } from '../dto/agentInfoDTO.model';
import { GBusinessUnit } from '../domain/gBusinessUnit.model';
export interface UpdateAgentStatusViewResponseDTO extends BaseDTO {
    agentInfo?: AgentInfoDTO;
    currentBusinsessUnit?: GBusinessUnit;
}