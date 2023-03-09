import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSecToFmeType } from '../domain/gSecToFmeType.model';
export interface SecGrpToFmeTypeRelSaveRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
    secGrpToFmeTypeRelList?: GSecToFmeType[];
    isDeleting?: boolean;
}