import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcCompletionApprovalRecordsRequestDTO extends BaseRequestDTO {
    snUpperLevelPkList?: string[];
}