import { NcTypDisCdRel } from '../domain/ncTypDisCdRel.model';
export interface CreateUpdateDeleteNcTypeToDispCodeRequestDTO {
    ncTypeToDispCodeRelationList?: NcTypDisCdRel[];
    businessUnit?: string;
}