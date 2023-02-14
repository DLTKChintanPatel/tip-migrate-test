import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    loginId?: string;
}