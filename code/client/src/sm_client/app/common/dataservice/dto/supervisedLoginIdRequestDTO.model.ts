import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SupervisedLoginIdRequestDTO extends BaseRequestDTO {
    loginId?: string;
}