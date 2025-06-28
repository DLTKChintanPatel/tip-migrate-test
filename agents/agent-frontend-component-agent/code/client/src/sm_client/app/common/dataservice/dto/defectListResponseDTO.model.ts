import { BaseDTO } from '../dto/baseDTO.model';
import { NcGeneralDefectDataDTO } from '../dto/ncGeneralDefectDataDTO.model';
export interface DefectListResponseDTO extends BaseDTO {
    defectList?: NcGeneralDefectDataDTO[];
}