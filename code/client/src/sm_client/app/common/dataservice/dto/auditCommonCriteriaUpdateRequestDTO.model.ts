import { AmCommCrit } from "../domain/amCommCrit.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface AuditCommonCriteriaUpdateRequestDTO extends BaseRequestDTO {
     auditCommonCriteria?: AmCommCrit;
     histReactivate?: string;
     isDeleting?: boolean;
     memoText?: string;
     memoTextEdited?: boolean;
}