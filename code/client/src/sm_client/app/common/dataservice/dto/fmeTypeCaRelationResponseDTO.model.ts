import { BaseDTO } from '../dto/baseDTO.model';
import { CaType } from '../domain/caType.model';
export interface FmeTypeCaRelationResponseDTO extends BaseDTO {
    caTypeList?: CaType[];
}