import { BaseDTO } from '../dto/baseDTO.model';
export interface ChRecordGetRequestDTO extends BaseDTO {
    chsn?: number;
    chnumber?: string;
    chTypeRev?: number;
    loginId?: string;
    businessUnit?: string;
    isChViewOnly?: boolean;
    customerNumber?: string;
    securityGroups?: string[];
    forReport?: boolean;
}