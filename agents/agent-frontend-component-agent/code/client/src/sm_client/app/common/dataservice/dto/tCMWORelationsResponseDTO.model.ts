import { BaseDTO } from '../dto/baseDTO.model';
import { TCMWORelationDTO } from '../dto/tCMWORelationDTO.model';
export interface TCMWORelationsResponseDTO extends BaseDTO {
    tcmWoRelationList?: TCMWORelationDTO[];
}