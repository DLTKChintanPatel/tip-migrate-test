import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DefectLocationDefectRelDTO extends BaseRequestDTO {
    gdefectLocRelPk?: number;
    defectLocation?: string;
    businessUnit?: string;
    defectCode?: string;
    defLongDesc?: string;
    dateModified?: string;
    whoModified?: string;
    origBusinessUnit?: string;
}