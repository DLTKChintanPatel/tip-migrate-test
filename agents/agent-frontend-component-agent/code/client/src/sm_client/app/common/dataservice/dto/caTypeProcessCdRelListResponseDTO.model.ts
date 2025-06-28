import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeProcessCdRelDTO } from '../dto/caTypeProcessCdRelDTO.model';
export interface CaTypeProcessCdRelListResponseDTO extends BaseDTO {
    caTypeProcessCdRelList?: CaTypeProcessCdRelDTO[];
}