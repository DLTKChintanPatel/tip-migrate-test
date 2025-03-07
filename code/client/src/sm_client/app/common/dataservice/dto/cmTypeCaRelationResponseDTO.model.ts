import { BaseDTO } from '../dto/baseDTO.model';
import { CaType } from '../domain/caType.model';
export interface CmTypeCaRelationResponseDTO extends BaseDTO {
    caTypeList?: CaType[];
}