import { CaAppr } from '../domain/caAppr.model';
export interface CASortApprovalRequestDTO {
    casn?: number;
    businessUnit?: string;
    caApprList?: CaAppr[];
}