import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ResendErroredEmailRequest extends BaseRequestDTO {
    msgId?: number;
}