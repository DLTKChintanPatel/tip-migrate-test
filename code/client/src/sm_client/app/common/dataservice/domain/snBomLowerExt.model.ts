import { DomainBase } from '../domain/domainBase.model';
export interface SnBomLowerExt extends DomainBase {
    snBomLowerPk?: number;
    traceByInventoryItemNumber?: string;
    cureStepOrder?: number;
    cureSubStepOrder?: number;
}