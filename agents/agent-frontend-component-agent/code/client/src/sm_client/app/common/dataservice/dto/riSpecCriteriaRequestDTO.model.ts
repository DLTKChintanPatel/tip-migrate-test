import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiSpecCriteriaRequestDTO extends BaseRequestDTO {
    critCode?: string;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    siteCode?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
    rstatus?: string;
}