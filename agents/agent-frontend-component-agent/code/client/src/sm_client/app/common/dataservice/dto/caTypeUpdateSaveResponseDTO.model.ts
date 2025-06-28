import { BaseDTO } from '../dto/baseDTO.model';
import { CaType } from '../domain/caType.model';
export interface CaTypeUpdateSaveResponseDTO extends BaseDTO {
    caTypeRecord?: CaType;
}