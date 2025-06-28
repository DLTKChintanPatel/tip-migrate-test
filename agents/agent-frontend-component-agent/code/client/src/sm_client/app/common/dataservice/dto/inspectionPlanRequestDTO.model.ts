import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface InspectionPlanRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    partRev?: string;
    poNumber?: string;
    poLine?: number;
    supplier?: string;
    siteCode?: string;
    commodity?: string;
    partGroup?: string;
    manufacturer?: string;
    customer?: string;
    warehouse?: string;
    firstarticle?: string;
    lotByLot?: string;
    periodicInsp?: string;
    engineering?: string;
    sourceInsp?: string;
    appliesToCertify?: string;
}