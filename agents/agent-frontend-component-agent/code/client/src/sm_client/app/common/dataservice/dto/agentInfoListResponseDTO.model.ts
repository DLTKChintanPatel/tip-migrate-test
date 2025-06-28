import { BaseDTO } from '../dto/baseDTO.model';
import { AgentInfoDTO } from '../dto/agentInfoDTO.model';
export interface AgentInfoListResponseDTO extends BaseDTO {
    agentInfoList?: AgentInfoDTO[];
}