import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskApprovalsListRequestDTO extends BaseRequestDTO {
    rsksn?: number;
}