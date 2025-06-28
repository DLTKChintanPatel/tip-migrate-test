import { BaseDTO } from '../dto/baseDTO.model';
export interface AgentProcessRequestDTO extends BaseDTO {
    businessUnit?: string;
    mrpType?: string;
    agentType?: string;
    interfaceType?: string;
}