import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeDefectLocRelDTO } from '../dto/caTypeDefectLocRelDTO.model';
export interface CaTypeDefectLocRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeDefectLocRelRecord?: CaTypeDefectLocRelDTO;
}