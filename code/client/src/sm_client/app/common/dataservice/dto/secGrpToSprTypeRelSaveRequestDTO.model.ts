import { GSecToSprType } from '../domain/gSecToSprType.model';
export interface SecGrpToSprTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToSprTypeRelList?: GSecToSprType[];
    isDeleting?: boolean;
}