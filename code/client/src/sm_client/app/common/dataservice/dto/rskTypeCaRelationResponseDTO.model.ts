import { BaseDTO } from '../dto/baseDTO.model';
import { CaType } from '../domain/caType.model';
export interface RskTypeCaRelationResponseDTO extends BaseDTO {
    caTypeList?: CaType[];
}