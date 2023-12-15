import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface Get5WhyPopupRequestDTO extends BaseRequestDTO {
    letter?: string;
    modulesn?: number;
    moduleName?: string;
    fromAuditTrail?: boolean;
}