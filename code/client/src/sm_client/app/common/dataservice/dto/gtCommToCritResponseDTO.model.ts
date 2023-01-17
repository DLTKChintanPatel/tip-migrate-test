import { BaseDTO } from '../dto/baseDTO.model';
export interface GtCommToCritResponseDTO extends BaseDTO {
    commRefNum?: string;
    critCode?: string;
    critCodeOrder?: number;
    businessUnit?: string;
    critCodeDesc?: string;
}