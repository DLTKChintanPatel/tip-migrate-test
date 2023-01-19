import { DomainBase } from '../domain/domainBase.model';
export interface GtLocation extends DomainBase {
    gtLocationPk?: number;
    location?: string;
    locationDesc?: string;
    stockRoom?: string;
    gtype?: string;
    businessUnit?: string;
    rstatus?: string;
    primaryGtLocationContact?: string;
    secondaryGtLocationContact?: string;
    alternateGtLocationContact?: string;
    revisedBy?: string;
    dateRevised?: string;
}