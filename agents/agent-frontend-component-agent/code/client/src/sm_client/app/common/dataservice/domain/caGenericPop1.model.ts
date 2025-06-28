import { DomainBase } from '../domain/domainBase.model';

export interface CaGenericPop1 extends DomainBase {
    businessUnit?: string;
    caGenericPop1Pk?: number;
    caLetter?: string;
    caLetterOrd?: number;
    casn?: number;
    charasticMtsn?: number;
    charasticText?: string;
    isCharasticTextRevised?: string;
    dateDiscovered?: string;
    departmentResp?: string;
    discoveryOp?: string;
    drawAttach1?: string;
    drawAttach2?: string;
    drawAttach3?: string;
    drawAttach4?: string;
    drawingNumber?: string;
    drawingRev?: string;
    drawingSheet?: string;
    drawingZone?: string;
    extentMtsn?: number;
    extentText?: string;
    isExtentTextRevised?: string;
    locationResp?: string;
    partNumber?: string;
    workCenterResp?: string;
}