import { BaseDTO } from '../dto/baseDTO.model';
export interface AgentLogDTO extends BaseDTO {
    logId?: number;
    serviceType?: string;
    processType?: string;
    agentType?: string;
    businessUnit?: string;
    logDate?: string;
    logLevel?: number;
    logTrace?: string;
    logIdForEachRun?: number;
    logTraceDetailed?: string;
}