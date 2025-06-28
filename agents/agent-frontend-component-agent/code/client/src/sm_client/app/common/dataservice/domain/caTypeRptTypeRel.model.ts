import { DomainBase } from '../domain/domainBase.model';
export interface CaTypeRptTypeRel extends DomainBase {
    caTypeRptTypeRelPk?: number;
    caType?: string;
    caRptType?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    defaultPopupCheckbox?: string;
}