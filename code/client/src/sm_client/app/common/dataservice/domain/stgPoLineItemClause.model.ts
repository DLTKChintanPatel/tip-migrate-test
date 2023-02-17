import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgPoLineItemClause extends StgMasterBase {
    poLineItemClauseId?: number;
    poNumber?: string;
    poLine?: number;
    clauseCode?: string;
    clauseDesc?: string;
    clauseMtsn?: number;
    releaseNum?: number;
    shipmentNum?: number;
}