import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    loginId?: string;
}