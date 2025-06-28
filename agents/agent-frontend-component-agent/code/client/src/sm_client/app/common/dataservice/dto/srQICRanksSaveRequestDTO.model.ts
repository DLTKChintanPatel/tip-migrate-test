import { SrQicRanks } from '../domain/srQicRanks.model';
export interface SrQICRanksSaveRequestDTO {
    srQicRanksList?: SrQicRanks[];
    businessUnit?: string;
    supplierNumber?: string;
    siteCode?: string;
    srCategory?: string;
}