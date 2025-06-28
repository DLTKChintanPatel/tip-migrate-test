import { AcGtAccess } from '../domain/acGtAccess.model';
export interface SecGrpToGtTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToGtTypeRelList?: AcGtAccess[];
    isDeleting?: boolean;
    securityGroupList?: string[];
}