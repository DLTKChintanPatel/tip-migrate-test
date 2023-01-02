import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaSubscriptionListRequestDTO extends BaseRequestDTO {
    casn?: number | string;
    loginId?: string;
}