import { GPartCriticality } from '../domain/gPartCriticality.model';
import { BaseDTO } from "./baseDTO.model";

export interface PartCriticalityUpdateResponseDTO extends BaseDTO {
    partCriticality?: GPartCriticality;
    message?: string;
    messageType?: string;
}