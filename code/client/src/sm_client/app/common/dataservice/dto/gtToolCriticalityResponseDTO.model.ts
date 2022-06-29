import { BaseDTO } from './baseDTO.model';

export interface GtToolCriticalityResponseDTO extends BaseDTO {
    toolCriticalityCode?: string;
    toolCriticalityDesc?: string;
    priority?: string;
    isDefault?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    dateRevised?: Date;
}