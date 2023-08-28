import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetAmSpecificCriteriaListRequestDTO extends BaseRequestDTO {
    critCode?: string;
    partNumber?: string;
    supplier?: string;
    siteCode?: string;
    location?: string;
    auditType?: string;
    orderBy?: string;
    processCode?: string;
}