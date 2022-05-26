import {GPartCriticality} from '../domain/gPartCriticality.model';
import {BaseDTO} from './baseDTO.model';

export interface PartCriticalityCodeListResponseDTO extends BaseDTO {
    partCriticalityList? : (GPartCriticality) [];
    message?: string;
    messageType?: string;
}