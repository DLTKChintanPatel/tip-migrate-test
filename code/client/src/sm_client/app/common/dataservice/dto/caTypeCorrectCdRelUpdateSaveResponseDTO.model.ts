import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeCorrectCdRelDTO } from '../dto/caTypeCorrectCdRelDTO.model';
export interface CaTypeCorrectCdRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeCorrectCdRelRecord?: CaTypeCorrectCdRelDTO;
}