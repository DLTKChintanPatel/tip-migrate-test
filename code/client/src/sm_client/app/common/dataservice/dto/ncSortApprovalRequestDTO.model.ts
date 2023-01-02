import { NcAppr } from '../domain/ncAppr.model';
export interface NcSortApprovalRequestDTO {
    ncsn?: number;
    businessUnit?: string;
    ncApprList?: NcAppr[];
}