import { DomainBase } from '../domain/domainBase.model';
export interface LabelCheckOutToolNum extends DomainBase {
    labelCheckOutToolNumId?: number;
    businessUnit?: string;
    toolNum?: string;
    calDueDate?: Date;
    dateGenerated?: string;
}