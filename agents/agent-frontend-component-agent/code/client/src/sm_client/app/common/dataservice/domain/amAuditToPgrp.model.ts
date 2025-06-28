import { DomainBase } from '../domain/domainBase.model';
export interface AmAuditToPgrp extends DomainBase {
    amAuditToPgrpPk?: number;
    amsn?: number;
    partGroup?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    origBusinessUnit?: string;
    description?: string;
}