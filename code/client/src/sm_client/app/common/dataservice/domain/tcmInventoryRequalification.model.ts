import { DomainBase } from '../domain/domainBase.model';
export interface TcmInventoryRequalification extends DomainBase {
    requalifiedBy?: string;
    dateOfRequalification?: string;
    authorizingDocument?: string;
    currentShelfLifeExpirationDate?: string;
    currentRemainingRoomMinutes?: number;
    newShelfLifeExpirationDate?: string;
    newRemainingRoomMinutes?: number;
    commentMtsn?: number;
    attachmentGrp?: number;
    rStatus?: string;
    businessUnit?: string;
    tcmInventoryRequalificationPk?: number;
    tcmInventoryPk?: number;
    newLifeLimitExpDate?: string;
    currentLifeLimitExpDate?: string;
}