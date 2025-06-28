import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeRelationDTO } from '../dto/caTypeRelationDTO.model';
export interface AmTypeToCaTypeListResponseDTO extends BaseDTO {
    caTypeList?: CaTypeRelationDTO[];
}