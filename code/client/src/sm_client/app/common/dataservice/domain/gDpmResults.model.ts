import { DomainBase } from '../domain/domainBase.model';
export interface GDpmResults extends DomainBase {
    gdpmResultsPk?: number;
    dpmSn?: number;
    partNumber?: string;
    operationCode?: string;
    calcDate?: string;
    opportunityQty?: number;
    defectQty?: number;
    dpm1?: number;
    dpm3?: number;
    appliesTo?: string;
    businessUnit?: string;
}