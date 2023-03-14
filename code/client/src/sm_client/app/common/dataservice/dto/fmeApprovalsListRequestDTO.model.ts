import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeApprovalsListRequestDTO extends BaseRequestDTO {
    fmesn?: number;
}