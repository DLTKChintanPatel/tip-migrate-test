import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DataSegmentOverrideRequestDTO extends BaseRequestDTO {
    batchPk?: number;
    overrideAttachmentGrp?: number;
    whoApproved?: string;
    overriddenFor?: string;
    comments?: string;
    elementId?: number;
    elementRevision?: number;
}