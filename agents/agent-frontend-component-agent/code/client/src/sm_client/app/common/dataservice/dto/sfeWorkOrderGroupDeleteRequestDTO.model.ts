import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SfeWorkOrderGroupDeleteRequestDTO extends BaseRequestDTO {
    snsn?: number;
    groupNumber?: string;
    serialNum?: string;
}