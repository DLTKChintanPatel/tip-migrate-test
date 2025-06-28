import { BaseDTO } from '../dto/baseDTO.model';
import { CaRelationDTO } from '../dto/caRelationDTO.model';
import { CaType } from '../domain/caType.model';
export interface NcTypeCaRelationResponseDTO extends BaseDTO {
    caRelation?: CaRelationDTO[];
    caTypeList?: CaType[];
}