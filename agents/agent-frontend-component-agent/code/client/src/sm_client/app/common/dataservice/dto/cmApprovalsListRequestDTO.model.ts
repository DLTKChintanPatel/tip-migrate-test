import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmApprovalsListRequestDTO extends BaseRequestDTO {
    cmsn?: number;
}