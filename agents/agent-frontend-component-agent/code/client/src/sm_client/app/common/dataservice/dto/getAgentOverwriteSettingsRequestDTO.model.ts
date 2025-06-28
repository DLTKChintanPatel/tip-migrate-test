import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetAgentOverwriteSettingsRequestDTO extends BaseRequestDTO {
    interfaceType?: string;
    agentType?: string;
    mrpType?: string;
}