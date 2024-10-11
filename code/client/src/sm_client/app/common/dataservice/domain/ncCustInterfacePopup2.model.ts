import { DomainBase } from '../domain/domainBase.model';

export interface NcCustInterfacePopup2 extends DomainBase {
    businessUnit?: string;
    classCharacteristics?: string;
    classCode?: string;
    clifsAffected?: string;
    clifscode?: string;
    contractMaterial?: string;
    contractType?: string;
    custIntReqAffected?: string;
    custIntRequired?: string;
    dateModified?: string;
    endCategory?: string;
    customField1?: string;
    customField2?: string;
    customField3?: string;
    customField4?: string;
    fieldObservable?: string;
    fmeaCil?: string;
    fractureAffected?: string;
    fractureCriticalPart?: string;
    frequency?: string;
    lineNumber?: number;
    ncCustInterfacePopup2Pk?: number;
    ncLetter?: string;
    ncLetterOrd?: number;
    ncsn?: number;
    revision?: number;
    whoModified?: string;
    windSweptSurfaceCritical?: string;
    letterAndLine?: string;
}