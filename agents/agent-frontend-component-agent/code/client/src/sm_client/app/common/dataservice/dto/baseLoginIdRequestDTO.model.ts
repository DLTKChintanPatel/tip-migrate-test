import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface BaseLoginIdRequestDTO extends BaseRequestDTO {
    loginId?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
}