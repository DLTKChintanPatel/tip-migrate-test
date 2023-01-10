import { DomainBase } from '../domain/domainBase.model';
export interface SrVendorLetterQm extends DomainBase {
    configName?: string;
    businessUnit?: string;
    srVendorLetterPk?: number;
    showPoDelivery?: string;
    showPoDeliveryOntime?: string;
    showPoDeliveryEarly?: string;
    showPoDeliveryLate?: string;
    showPoDeliveryOutstanding?: string;
    periodsPoDelivery?: number;
}