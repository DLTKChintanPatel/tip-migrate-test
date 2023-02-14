import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChTypeToApprovalGroupListRequestDTO extends BaseRequestDTO {
    chType?: string;
}