import { GSecToAmType } from '../domain/gSecToAmType.model';
export interface SecGrpToAmTypeRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToAmTypeRelList?: GSecToAmType[];
    isDeleting?: boolean;
}