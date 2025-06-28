import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeDefectLocRelDTO } from '../dto/caTypeDefectLocRelDTO.model';
export interface CaTypeDefectLocRelListResponseDTO extends BaseDTO {
    caTypeDefectLocRelList?: CaTypeDefectLocRelDTO[];
}