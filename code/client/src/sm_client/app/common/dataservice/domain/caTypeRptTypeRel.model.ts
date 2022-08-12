import { DomainBase } from '../domain/domainBase.model';
export interface CaTypeRptTypeRel extends DomainBase {
    defaultPopupCheckbox: string;
    caTypeRptTypeRelPk?: number;
    caType?: string;
    caRptType?: string;
    businessUnit?: string;
}