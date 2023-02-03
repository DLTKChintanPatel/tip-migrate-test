import { DomainBase } from '../domain/domainBase.model';
export interface OperationTimeLapseData extends DomainBase {
    operationTimeLapseDataPk?: number;
    gOperationPk?: number;
    opCodeRevision?: number;
    gUiElementPk?: number;
    dataSegmentPk?: number;
    operationCodeCollectionPk?: number;
    stepOrder?: number;
    subStepOrder?: number;
    modulePk?: number;
}