import { BaseDTO } from './baseDTO.model';
import { EndUsePartModelLoginRelationDTO } from './endUsePartModelLoginRelationDTO.model';

export interface EndUsePartModelLoginIdRelationListResponseDTO extends BaseDTO {
    relationList: EndUsePartModelLoginRelationDTO[];
}