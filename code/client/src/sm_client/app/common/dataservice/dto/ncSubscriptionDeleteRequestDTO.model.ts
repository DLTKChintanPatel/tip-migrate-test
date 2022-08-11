import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    ncsn?: number;
    loginId?: string;
}