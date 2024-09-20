import { DomainBase } from '../domain/domainBase.model';
export interface NcGenericPop6 extends DomainBase {
    ncGenericPop6Pk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    discoveryOp?: string;
    dateDiscovered?: string;
    departmentResp?: string;
    partNumber?: string;
    drawingNumber?: string;
    drawingRev?: string;
    drawingSheet?: string;
    drawingZone?: string;
    charasticMtsn?: number;
    extentMtsn?: number;
    ncLetterOrd?: number;
    drawAttach1?: string;
    drawAttach2?: string;
    drawAttach3?: string;
    drawAttach4?: string;
    businessUnit?: string;
    locationResp?: string;
    workCenterResp?: string;
    letterAndLine?: string;
    
    //non-DB field
    charasticText?: string
    extentText?: string;
}