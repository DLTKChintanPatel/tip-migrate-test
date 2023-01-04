import { AmType } from "../domain/amType.model";
import { BaseDTO } from "./baseDTO.model";

export interface AmTypeToCommCritAuditListResponseDTO extends BaseDTO {
    amTypes?: (AmType)[];
}