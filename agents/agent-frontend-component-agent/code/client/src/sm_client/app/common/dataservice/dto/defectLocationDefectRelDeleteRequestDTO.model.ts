import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DefectLocationDefectRelDeleteRequestDTO extends BaseRequestDTO {
    gdefectLocRelPk?: number;
    defectLocation?: string;
}