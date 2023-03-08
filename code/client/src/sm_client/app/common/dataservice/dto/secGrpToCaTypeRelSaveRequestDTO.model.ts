import { GSecToCaType } from '../domain/gSecToCaType.model';
export interface SecGrpToCaTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToCaTypeRelList?: GSecToCaType[];
    isDeleting?: boolean;
}