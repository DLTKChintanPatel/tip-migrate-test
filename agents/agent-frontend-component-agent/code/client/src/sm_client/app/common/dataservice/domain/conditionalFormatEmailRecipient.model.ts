import { DomainBase } from '../domain/domainBase.model';
export interface ConditionalFormatEmailRecipient extends DomainBase {
    ownerId?: string;
    formatName?: string;
    moduleType?: string;
    loginId?: string;
    revisedBy?: string;
    dateRevised?: string;
    conditionalFormatEmailRecipientPk?: number;
}