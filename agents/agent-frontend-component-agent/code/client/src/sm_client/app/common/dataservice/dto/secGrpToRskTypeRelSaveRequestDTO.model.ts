import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSecToRskType } from '../domain/gSecToRskType.model';
export interface SecGrpToRskTypeRelSaveRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
    secGrpToRskTypeRelList?: GSecToRskType[];
    isDeleting?: boolean;
}