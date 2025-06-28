import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProcessDefectRelDeleteRequestDTO extends BaseRequestDTO {
    gprocessToDefectRelPk?: number;
    processCode?: string;
}