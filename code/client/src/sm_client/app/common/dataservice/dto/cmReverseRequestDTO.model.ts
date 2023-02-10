import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmReverseRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    comments?: string;
    reverseToStatus?: string;
    conditions?: string;
}