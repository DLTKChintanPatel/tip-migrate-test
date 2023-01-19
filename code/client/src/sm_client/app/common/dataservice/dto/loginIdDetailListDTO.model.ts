import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LoginIdDetailListDTO extends BaseRequestDTO {
    loginids?: string[];
}