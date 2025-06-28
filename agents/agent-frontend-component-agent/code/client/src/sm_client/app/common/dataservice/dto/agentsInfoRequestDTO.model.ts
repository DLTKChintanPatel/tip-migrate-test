import { BaseDTO } from '../dto/baseDTO.model';
export interface AgentsInfoRequestDTO extends BaseDTO {
    agentServer?: string;
    businessUnit?: string;
    serviceType?: string;
    processType?: string;
    agentType?: string;
    interfaceType?: string;
    agentActive?: boolean;
    adminLoginId?: string;
    scheduleType?: string;
    scheduleInterval?: string;
    scheduleDate?: string;
    logFileSize?: number;
    errorLoggingName?: string;
    noOfDaysToPurgeStaging?: number;
    noOfDaysToPurgeLog?: number;
    skipRows?: number;
    takeRows?: number;
    requireTotalCount?: boolean;
}