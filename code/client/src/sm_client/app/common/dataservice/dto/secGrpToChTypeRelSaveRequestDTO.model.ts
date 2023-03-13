import { GSecToChType } from '../domain/gSecToChType.model';
export interface SecGrpToChTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToChTypeRelList?: GSecToChType[];
    isDeleting?: boolean;
}