import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMWOValidateRequestDTO extends BaseRequestDTO {
    parent?: string;
    child?: string;
}