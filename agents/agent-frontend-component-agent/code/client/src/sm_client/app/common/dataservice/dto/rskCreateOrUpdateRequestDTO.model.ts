import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskRecord } from '../domain/rskRecord.model';
export interface RskCreateOrUpdateRequestDTO extends BaseRequestDTO {
    rskRecord?: RskRecord;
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