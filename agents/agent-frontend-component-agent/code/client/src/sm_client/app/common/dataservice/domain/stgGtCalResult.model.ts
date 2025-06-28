import { StgBase } from '../domain/stgBase.model';
export interface StgGtCalResult extends StgBase {
    stgGtCalResultId?: number;
    stgGtCalRecordId?: number;
    critSn?: number;
    critRev?: number;
    passFail?: string;
    beforeCal?: string;
    afterCal?: string;
    loginId?: string;
    skillLevel?: string;
    operationStatus?: string;
    calResultMemoText?: string;
    revisionDate?: Date;
    critType?: string;
    critCodeOrder?: number;
    critGroupOrder?: number;
    revision?: number;
    isTextRevised?: string;
    critCode?: string;
}