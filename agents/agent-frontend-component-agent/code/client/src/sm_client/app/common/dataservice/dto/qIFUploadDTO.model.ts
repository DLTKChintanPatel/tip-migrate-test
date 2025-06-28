import { BaseDTO } from '../dto/baseDTO.model';
import { SaveInspectionRowRequestDTO } from '../dto/saveInspectionRowRequestDTO.model';
export interface QIFUploadDTO extends BaseDTO {
    businessUnit?: string;
    loginId?: string;
    xmlString?: string;
    inspectionData?: SaveInspectionRowRequestDTO;
    risn?: number;
}