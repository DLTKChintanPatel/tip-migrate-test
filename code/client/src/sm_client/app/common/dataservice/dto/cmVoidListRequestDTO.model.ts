import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmVoidListRequestDTO extends BaseRequestDTO {
    cmnumber?: string;
    cmPn?: string;
    cmPo?: string;
    cmStatus?: string[];
}