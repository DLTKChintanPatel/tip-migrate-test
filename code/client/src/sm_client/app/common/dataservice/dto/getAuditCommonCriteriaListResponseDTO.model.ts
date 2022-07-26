import { AmCommCrit } from "../domain/amCommCrit.model";
import { BaseDTO } from "./baseDTO.model";



export interface GetAuditCommonCriteriaListResponseDTO extends BaseDTO {
    auditCommonCriteriaList?: AmCommCrit[];
}