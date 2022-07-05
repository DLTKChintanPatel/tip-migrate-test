import { BaseDTO } from './baseDTO.model';

export interface GtToolClassResponseDTO extends BaseDTO {
    toolClass?: string;
    toolClassDesc?: string;
    status?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}