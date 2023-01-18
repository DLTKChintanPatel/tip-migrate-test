import { DomainBase } from '../domain/domainBase.model';
export interface TcmPwadmin extends DomainBase {
    securityGroup?: string;
    businessUnit?: string;
    conditionalFormattingAllowance?: number;
    tcmPwadminPk?: number;
    limitChangeInventoryStatusOnly?: string;
    allowInventoryRequalification?: string;
    allowPreReleaseCheckOut?: string;
    allowInventoryItemSplit?: string;
    allowTransAllocLabWork?: string;
    allowEntryShelflifeExpdate?: string;
    allowEntryRemRoomMins?: string;
    allowAllocatedMaterialMassUpdate?: string;
}