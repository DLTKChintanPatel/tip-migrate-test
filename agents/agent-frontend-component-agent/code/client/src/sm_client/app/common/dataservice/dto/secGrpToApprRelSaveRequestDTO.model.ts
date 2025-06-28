import { GSecToApprGrp } from '../domain/gSecToApprGrp.model';
export interface SecGrpToApprRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToApprRelList?: GSecToApprGrp[];
    isDeleting?: boolean;
}