import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SpcCriteriaListRequestDTO extends BaseRequestDTO {
    critSn?: number;
    partNumber?: string;
    partRevision?: string;
    operationCode?: string;
    critCode?: string;
}