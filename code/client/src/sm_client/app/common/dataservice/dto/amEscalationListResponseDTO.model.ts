import { AmEscalationDTO } from "./amEscalationDTO.model";
import { BaseDTO } from "./baseDTO.model";




export interface AmEscalationListResponseDTO extends BaseDTO {
    escRecords?: AmEscalationDTO[];
    maxExceeded?: boolean;
}