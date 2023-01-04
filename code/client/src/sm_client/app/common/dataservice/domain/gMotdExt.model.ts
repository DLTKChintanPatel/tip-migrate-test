import { DomainBase } from '../domain/domainBase.model';
export interface GMotdExt extends DomainBase {
    gmotdPk?: number;
    motdSn?: number;
    businessUnit?: string;
    appliesToApq?: string;
    appliesToRsk?: string;
    appliesToFme?: string;
    appliesToGtStockRooms?: string;
    appliesToCm?: string;
    appliesToSfe?: string;
}