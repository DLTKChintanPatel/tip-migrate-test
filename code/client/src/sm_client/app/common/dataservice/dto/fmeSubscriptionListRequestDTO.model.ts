import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeSubscriptionListRequestDTO extends BaseRequestDTO {
    fmesn?: number;
}