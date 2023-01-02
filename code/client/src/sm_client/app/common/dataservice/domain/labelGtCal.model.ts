import { DomainBase } from '../domain/domainBase.model';
export interface LabelGtCal extends DomainBase {
    labelGtCalId?: number;
    businessUnit?: string;
    toolNum?: string;
    toolDesc?: string;
    partNumber?: string;
    calCompleteDate?: Date;
    calDueDate?: Date;
    passFail?: string;
    certNumber?: string;
    dateGenerated?: string;
}