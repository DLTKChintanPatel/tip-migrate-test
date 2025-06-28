import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeRecord } from '../domain/fmeRecord.model';
export interface FmeCreateOrUpdateRequestDTO extends BaseRequestDTO {
    fmeRecord?: FmeRecord;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    userAcceptedAllWarnings?: boolean;
    conditions?: string;
    screenName?: string;
    processingCommentText?: string;
    closureCommentText?: string;
}