import { DomainBase } from "./domainBase.model";

export interface NcGenericPop5 extends DomainBase {
    ncGenericPop5Pk?: number;
    activity?: string;
    businessUnit?: string;
    dateCode?: string;
    faultCorrected?: string;
    lineNumber?: number;
    mfgName?: string;
    mfgPartNumber?: string;
    mtlIssueInd?: string;
    mtlReqFlag?: string;
    ncLetter?: string;
    ncLetterOrd?: number;
    ncsn?: number;
    qtyRequired?: number;
    referenceDesig?: string;
    temperature?: string;
    testType?: string;
}