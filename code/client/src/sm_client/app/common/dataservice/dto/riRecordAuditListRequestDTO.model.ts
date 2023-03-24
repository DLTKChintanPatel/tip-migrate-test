import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RiRecordAuditListRequestDTO extends BaseRequestDTO {
    risn?: number;
}