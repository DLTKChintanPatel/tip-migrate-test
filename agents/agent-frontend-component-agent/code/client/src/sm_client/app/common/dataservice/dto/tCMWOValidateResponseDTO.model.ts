import { BaseDTO } from '../dto/baseDTO.model';
import { TCMWORelationDTO } from '../dto/tCMWORelationDTO.model';
export interface TCMWOValidateResponseDTO extends BaseDTO {
    tcmWoRelation?: TCMWORelationDTO;
}