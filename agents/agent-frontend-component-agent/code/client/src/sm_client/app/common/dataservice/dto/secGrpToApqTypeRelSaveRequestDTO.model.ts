import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSecToApqType } from '../domain/gSecToApqType.model';
export interface SecGrpToApqTypeRelSaveRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
    secGrpToApqTypeRelList?: GSecToApqType[];
    isDeleting?: boolean;
}