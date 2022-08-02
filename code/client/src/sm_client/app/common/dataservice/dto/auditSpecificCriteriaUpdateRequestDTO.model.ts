import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { AmCriteria } from '../domain/amCriteria.model';
export interface AuditSpecificCriteriaUpdateRequestDTO extends BaseRequestDTO {
    amCriteria?: AmCriteria;
    histReactivate?: string;
    isDeleting?: boolean;
    memoText?: string;
    memoTextEdited?: boolean;
}