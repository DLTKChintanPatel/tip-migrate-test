import { BaseDTO } from '../dto/baseDTO.model';
export interface TraceableConfigurationLowerLevelAuditTrailRequestDTO extends BaseDTO {
    businessUnit?: string;
    ulsn?: number;
    ulRev?: number;
}