import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ValidatePNReqestDTO extends BaseRequestDTO {
    partNumber?: string;
}