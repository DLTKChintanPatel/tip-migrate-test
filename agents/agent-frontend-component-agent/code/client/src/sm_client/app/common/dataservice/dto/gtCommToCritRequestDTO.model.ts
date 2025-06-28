import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtCommToCritRequestDTO extends BaseRequestDTO {
    commRefNum?: string;
    critCode?: string;
    critCodeDesc?: string;
    critCodeOrder?: number;
    businessUnit?: string;
    isNew?: boolean;
    isDeleting?: boolean;
}