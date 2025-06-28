import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DefectListRequestDTO extends BaseRequestDTO {
    defectCode?: string;
    defLongDesc?: string;
}