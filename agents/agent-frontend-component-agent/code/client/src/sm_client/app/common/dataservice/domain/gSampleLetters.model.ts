import { DomainBase } from '../domain/domainBase.model';
export interface GSampleLetters extends DomainBase {
    gSampleLettersPk?: number;
    inspectionLevel?: string;
    codeLetter?: string;
    lotSize?: number;
    rStatus?: string;
    businessUnit?: string;
    tipDefault?: string;
}