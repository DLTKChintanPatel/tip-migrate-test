import { SrQicRanks } from '../domain/srQicRanks.model';
export interface SrQICRanksPreviewDTO {
    siteCode?: string;
    srQicRanks?: SrQicRanks[];
}