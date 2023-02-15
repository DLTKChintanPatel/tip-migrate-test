import { ChIdentification } from '../domain/chIdentification.model';
export interface CHApprovalCommentsRequestDTO {
    chsn?: number;
    businessUnit?: string;
    approvalDescription?: string;
    approvalMtsn?: number;
    chRecord?: ChIdentification;
}