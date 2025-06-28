import { StgBase } from '../domain/stgBase.model';
export interface StgNcDetail extends StgBase {
    detailId?: number;
    headerId?: number;
    detailType?: string;
    ncLetter?: string;
    lineNumber?: number;
    lineQty?: number;
    causeCode?: string;
    disposition?: string;
    defectCode?: string;
    loginid?: string;
    ndate?: string;
    defectQty?: number;
    physicalQty?: number;
    componentPn?: string;
    componentSn?: string;
    attachmentGrp?: number;
    processCode?: string;
    referenceDesignator?: string;
    corrCode?: string;
    ncDesc?: string;
    correctiveActionDescription?: string;
    causeDescription?: string;
    dispDescription?: string;
    clsCommentsText?: string;
}