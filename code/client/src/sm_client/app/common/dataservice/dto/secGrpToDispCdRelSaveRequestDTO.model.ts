import { GSecToDisCdRel } from '../domain/gSecToDisCdRel.model';
export interface SecGrpToDispCdRelSaveRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    secGrpToDispCdRelList?: GSecToDisCdRel[];
    isDeleting?: boolean;
}