import { BaseDTO } from '../dto/baseDTO.model';
export interface RiFaiRequestDTO extends BaseDTO {
    partNumber?: string;
    partRevision?: string;
    manufacturer?: string;
    vnumber?: string;
    siteCode?: string;
    firstDate?: string;
    partType?: string;
    faiType?: string;
    reviewedBy?: string;
    reviewDate?: string;
    faiOrgCode?: string;
    poNumber?: string;
    risn?: number;
    faiComplete?: string;
    completedBy?: string;
    dateCompleted?: string;
    hardCopy?: string;
    businessUnit?: string;
    includeMbu?: boolean;
    false?: boolean;
}