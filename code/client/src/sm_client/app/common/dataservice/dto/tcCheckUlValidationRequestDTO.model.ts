import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcCheckUlValidationRequestDTO extends BaseRequestDTO {
    ulsn?: number;
}