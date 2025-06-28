import { DomainBase } from '../domain/domainBase.model';
export interface ConditionalFormat extends DomainBase {
    ownerId?: string;
    formatName?: string;
    moduleType?: string;
    enabled?: string;
    fillColor?: string;
    textColor?: string;
    sendEmail?: string;
    sendSms?: string;
    recipients?: string;
    conditionalFormatId?: number;
    notifiTemplt?: string;
    conditions?: string;
}