import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GAgentOverwriteSettings } from '../domain/gAgentOverwriteSettings.model';
export interface GetAgentOverwriteSettingsResponseDTO extends BaseRequestDTO {
    overwriteSettings?: GAgentOverwriteSettings[];
    interfaceType?: string;
    agentType?: string;
    mrpType?: string;
}