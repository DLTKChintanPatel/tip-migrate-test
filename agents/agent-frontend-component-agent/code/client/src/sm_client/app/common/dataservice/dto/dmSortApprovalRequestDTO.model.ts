import { DmAppr } from '../domain/dmAppr.model';
export interface DmSortApprovalRequestDTO {
    dmsn?: number;
    businessUnit?: string;
    dmApprList?: DmAppr[];
}