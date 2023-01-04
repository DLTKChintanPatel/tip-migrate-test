import { AmCommCrit } from "../domain/amCommCrit.model";
import { BaseDTO } from "./baseDTO.model";



export interface AuditCommonCriteriaUpdateResponseDTO extends BaseDTO {
    auditCommonCriteria?: AmCommCrit;
}