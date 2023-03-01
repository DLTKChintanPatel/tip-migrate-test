import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtTransRecordDTO } from '../dto/gtTransRecordDTO.model';
export interface GtTransSaveRequestDTO extends BaseRequestDTO {
    gtTransRecordDTO?: GtTransRecordDTO;
    inCommentsUpdated?: boolean;
    outCommentsUpdated?: boolean;
    inComments?: string;
    outComments?: string;
}