import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { InspectionSaveCritDTO } from '../dto/inspectionSaveCritDTO.model';
export interface IpBlankCritRequestDTO extends BaseRequestDTO {
    inspectionSaveCritDTO?: InspectionSaveCritDTO;
    blankCritDesc?: string;
    blankInstText?: string;
    blankInstChanged?: boolean;
    instAttachmentGrp?: number;
}