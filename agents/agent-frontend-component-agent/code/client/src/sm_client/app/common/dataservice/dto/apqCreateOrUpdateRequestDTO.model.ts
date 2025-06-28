import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqRecord } from '../domain/apqRecord.model';
export interface ApqCreateOrUpdateRequestDTO extends BaseRequestDTO {
    apqRecord?: ApqRecord;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    userAcceptedAllWarnings?: boolean;
    conditions?: string;
    screenName?: string;
    processingCommentText?: string;
    riskAssessmentCommentText?: string;
    closureCommentText?: string;
}