import { DomainBase } from '../domain/domainBase.model';
export interface GDllForms extends DomainBase {
    gdllFormsPk?: number;
    dllFormSn?: number;
    dllType?: string;
    dllName?: string;
    module?: string;
    formType?: string;
    formId?: number;
    formDesc?: string;
    rstatus?: string;
    whoModified?: string;
    dateModified?: string;
    appliesToIdn?: string;
    appliesToDis?: string;
    appliesToWca?: string;
    appliesToWpd?: string;
    appliesToWd?: string;
    appliesToWcl?: string;
    appliesToPur?: string;
    appliesToFlw?: string;
    businessUnit?: string;
    appliesToEval?: string;
    appliesToComp?: string;
    allowNestedCodes?: string;
}