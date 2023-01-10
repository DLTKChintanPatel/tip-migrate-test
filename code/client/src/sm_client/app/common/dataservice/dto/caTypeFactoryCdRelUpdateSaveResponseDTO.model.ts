import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeFactoryCdRelDTO } from '../dto/caTypeFactoryCdRelDTO.model';
export interface CaTypeFactoryCdRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeFactoryCdRelRecord?: CaTypeFactoryCdRelDTO;
}