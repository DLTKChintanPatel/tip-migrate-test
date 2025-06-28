import { BaseDTO } from '../dto/baseDTO.model';
import { DefectLocationDefectRelDTO } from '../dto/defectLocationDefectRelDTO.model';
export interface DefectLocationDefectDataResponseDTO extends BaseDTO {
    defectLocationDefectData?: DefectLocationDefectRelDTO[];
}