import { BaseDTO } from '../dto/baseDTO.model';
import { AgentLogDTO } from '../dto/agentLogDTO.model';
export interface AgentLogListResponseDTO extends BaseDTO {
    agentLogList?: AgentLogDTO[];
    totalCount?: number;
}