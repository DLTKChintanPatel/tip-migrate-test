import { GSecToDmType } from '../domain/gSecToDmType.model';
export interface SecGrpToDmTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToDmTypeRelList?: GSecToDmType[];
    isDeleting?: boolean;
}