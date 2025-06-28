import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeCorrectCdRelDTO } from '../dto/caTypeCorrectCdRelDTO.model';
export interface CaTypeCorrectCdRelListResponseDTO extends BaseDTO {
    caTypeCorrectCdRelList?: CaTypeCorrectCdRelDTO[];
}