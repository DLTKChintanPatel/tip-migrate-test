import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSecToCmType } from '../domain/gSecToCmType.model';
export interface SecGrpToCmTypeRelSaveRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
    secGrpToCmTypeRelList?: GSecToCmType[];
    isDeleting?: boolean;
}