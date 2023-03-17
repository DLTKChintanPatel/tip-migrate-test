import { InterfaceOptions } from '../domain/interfaceOptions.model';
import { AgentOptions } from '../domain/agentOptions.model';
export interface AgentInfoDTO {
    agentStatusPk?: number;
    agentServersPk?: number;
    agentServer?: string;
    agentPk?: number;
    businessUnit?: string;
    mrpType?: string;
    interfaceType?: string;
    agentType?: string;
    agentStatus?: string;
    nextStartTime?: string;
    lastRunTime?: string;
    interfaceOptionsPk?: number;
    interfaceOptions?: InterfaceOptions;
    agentOprionsPk?: number;
    agentOptions?: AgentOptions;
    revisedBy?: string;
    dateRevised?: string;
    mrpVersion?: string;
    mrpDateRevised?: Date;
    interfaceOptionsString?: string;
    agentOptionsString?: string;
    lastImportDate?: string;
    enableAgent?: string;
}