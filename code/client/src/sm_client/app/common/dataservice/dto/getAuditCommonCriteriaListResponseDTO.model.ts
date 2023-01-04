import {BaseDTO} from "./baseDTO.model";
import {AmCommCrit} from "../domain/amCommCrit.model";

export interface GetAuditCommonCriteriaListResponseDTO extends BaseDTO {
    auditCommonCriteriaList?: AmCommCrit[];
}
