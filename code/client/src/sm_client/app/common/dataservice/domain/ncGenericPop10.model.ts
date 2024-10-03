import { DomainBase } from "./domainBase.model";

export interface NcGenericPop10 extends DomainBase {
    ncGenericPop10Pk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    ncLetterOrd?: number;
    inherent?: string;
    induced?: string;
    unknown?: string;
    critical?: string;
    major?: string;
    minor?: string;
    compAnalysis?: string;
    postMortemCode?: string;
    failure?: string;
    elapsedTimeIn?: number;
    elapsedTimeOut?: number;
    fieldA?: string;
    fieldB?: string;
    fieldC?: string;
    fieldD?: string;
    fieldE?: string;
    businessUnit?: string;

    //Non-DB field(s)
    ncLetterAndLineNumber?: string;
}