import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmRecord } from '../domain/cmRecord.model';
export interface CmCreateOrUpdateRequestDTO extends BaseRequestDTO {
    cmRecord?: CmRecord;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    userAcceptedAllWarnings?: boolean;
    conditions?: string;
    screenName?: string;
    processingCommentText?: string;
    changeDescCommentText?: string;
    reasonForChangeCommentText?: string;
    closureCommentText?: string;
}