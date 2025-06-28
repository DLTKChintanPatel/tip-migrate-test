import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetDefaultCritRequestDTO extends BaseRequestDTO {
    critSn?: number;
    parentBu?: string;
}