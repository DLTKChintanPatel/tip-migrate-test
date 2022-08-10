import { BaseDTO } from '../dto/baseDTO.model';
import { CommCodeLoginIdRelationDTO } from '../dto/commCodeLoginIdRelationDTO.model';
export interface CommCodeLoginIdRelationUpdateResponseDTO extends BaseDTO {
    relation?: CommCodeLoginIdRelationDTO;
}