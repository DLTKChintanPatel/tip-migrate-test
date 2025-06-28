import { NcTypeCcCdRel } from '../domain/ncTypeCcCdRel.model';
export interface CreateUpdateDeleteNcTypeToCauseCodeRequestDTO {
    ncTypeToCauseCodeRelationList?: NcTypeCcCdRel[];
    businessUnit?: string;
}