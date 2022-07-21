import { BaseDTO } from '../dto/baseDTO.model';
import { CaType } from '../domain/caType.model';
export interface CaTypeListResponseDTO extends BaseDTO {
    caTypeList?: CaType[];
}