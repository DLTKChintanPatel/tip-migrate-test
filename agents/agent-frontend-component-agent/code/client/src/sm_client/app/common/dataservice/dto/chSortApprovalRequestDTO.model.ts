import { ChAppr } from '../domain/chAppr.model';
export interface ChSortApprovalRequestDTO {
    chsn?: number;
    businessUnit?: string;
    chApprList?: ChAppr[];
}