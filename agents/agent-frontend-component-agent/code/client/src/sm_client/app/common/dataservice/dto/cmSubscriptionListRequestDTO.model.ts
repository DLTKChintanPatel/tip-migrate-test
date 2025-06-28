import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmSubscriptionListRequestDTO extends BaseRequestDTO {
    cmsn?: number;
}