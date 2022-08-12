import { BaseDTO } from '../dto/baseDTO.model';
export interface DefectCodeResponseDTO extends BaseDTO {
    defectCode?: string;
    defLongDesc?: string;
}