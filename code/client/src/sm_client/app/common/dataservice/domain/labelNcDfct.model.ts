import { DomainBase } from '../domain/domainBase.model';
export interface LabelNcDfct extends DomainBase {
    labelNcDfctId?: number;
    businessUnit?: string;
    ncnumber?: string;
    ncPn?: string;
    partDesc?: string;
    ncPo?: string;
    ncQtyNc?: number;
    loginid?: string;
    ncSummary?: string;
    ncReferenceDoc?: string;
    dateGenerated?: Date;
}