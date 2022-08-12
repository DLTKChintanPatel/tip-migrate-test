import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CorrectiveActionVerifyRequestDTO extends BaseRequestDTO {
    caNumber?: string;
    ncTypeToLimitTo?: string;
}