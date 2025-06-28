import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeFactoryCdRelDTO } from '../dto/caTypeFactoryCdRelDTO.model';
export interface CaTypeFactoryCdRelListResponseDTO extends BaseDTO {
    caTypeFactoryCdRelList?: CaTypeFactoryCdRelDTO[];
}