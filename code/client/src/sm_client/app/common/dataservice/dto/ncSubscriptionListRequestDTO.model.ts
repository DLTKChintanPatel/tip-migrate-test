import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcSubscriptionListRequestDTO extends BaseRequestDTO {
    ncsn?: number;
    loginId?: string;
}