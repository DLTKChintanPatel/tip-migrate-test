import { GSecToNcType } from '../domain/gSecToNcType.model';
export interface SecGrpToNcTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToNcTypeRelList?: GSecToNcType[];
    isDeleting?: boolean;
}