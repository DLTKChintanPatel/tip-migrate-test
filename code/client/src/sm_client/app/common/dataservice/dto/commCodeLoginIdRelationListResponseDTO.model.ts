import { BaseDTO } from '../dto/baseDTO.model';
import { CommCodeLoginIdRelationDTO } from '../dto/commCodeLoginIdRelationDTO.model';
export interface CommCodeLoginIdRelationListResponseDTO extends BaseDTO {
    relationList?: CommCodeLoginIdRelationDTO[];
}