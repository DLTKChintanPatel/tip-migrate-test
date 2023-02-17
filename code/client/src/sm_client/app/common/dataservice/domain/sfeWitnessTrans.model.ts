import { DomainBase } from '../domain/domainBase.model';
export interface SfeWitnessTrans extends DomainBase {
    workOrder?: string;
    businessUnit?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    serialNum?: string;
    quantity?: number;
    whoWitnessed?: string;
    dateWitnessed?: string;
    witnessCommentMtsn?: number;
    rstatus?: string;
    attachmentGrp?: number;
    firstName?: string;
    lastName?: string;
}