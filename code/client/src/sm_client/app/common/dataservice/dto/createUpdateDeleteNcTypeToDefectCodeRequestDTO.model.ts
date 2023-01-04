import { NcTypDefCdRel } from '../domain/ncTypDefCdRel.model';
export interface CreateUpdateDeleteNcTypeToDefectCodeRequestDTO {
    ncTypeToDefectCodeRelationList?: NcTypDefCdRel[];
    businessUnit?: string;
}