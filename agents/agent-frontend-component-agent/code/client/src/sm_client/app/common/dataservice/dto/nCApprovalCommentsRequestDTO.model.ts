import { Nonconform } from '../domain/nonconform.model';
export interface NCApprovalCommentsRequestDTO {
    ncsn?: number;
    businessUnit?: string;
    approvalDescription?: string;
    approvalMtsn?: number;
    ncRecord?: Nonconform;
}