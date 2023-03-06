import { Correct } from '../domain/correct.model';
export interface CAApprovalCommentsRequestDTO {
    casn?: number;
    businessUnit?: string;
    approvalDescription?: string;
    approvalMtsn?: number;
    caRecord?: Correct;
}