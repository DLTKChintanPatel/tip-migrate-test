import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeStdLnRelDTO } from '../dto/caTypeStdLnRelDTO.model';
export interface CaTypeStdLnRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeStdLnRelRecord?: CaTypeStdLnRelDTO;
}