import { BaseDTO } from './baseDTO.model';
import { EndUsePartModelLoginRelationDTO } from './endUsePartModelLoginRelationDTO.model';

export interface EndUsePartModelLoginIdRelationUpdateResponseDTO extends BaseDTO {
    relation: EndUsePartModelLoginRelationDTO;
}