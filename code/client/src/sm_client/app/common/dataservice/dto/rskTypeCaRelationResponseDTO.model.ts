import { BaseDTO } from '../dto/baseDTO.model';
import { RskCaRelationDTO } from '../dto/rskCaRelationDTO.model';
import { CaType } from '../domain/caType.model';
export interface RskTypeCaRelationResponseDTO extends BaseDTO {
    caRelation?: RskCaRelationDTO[];
    caTypeList?: CaType[];
}