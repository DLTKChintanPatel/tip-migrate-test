import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeProcessCdRelDTO } from '../dto/caTypeProcessCdRelDTO.model';
export interface CaTypeProcessCdRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeProcessCdRelRecord?: CaTypeProcessCdRelDTO;
}