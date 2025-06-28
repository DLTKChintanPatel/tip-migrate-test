import { BaseDTO } from "./baseDTO.model";
import { PartGroupClauseCodeRelationDTO } from "./partGroupClauseCodeRelationDTO.model";

export interface PartGroupClauseCodeRelationListResponseDTO extends BaseDTO {
    relationList?: (PartGroupClauseCodeRelationDTO)[];
    message?: string;
    messageType?: string;
}