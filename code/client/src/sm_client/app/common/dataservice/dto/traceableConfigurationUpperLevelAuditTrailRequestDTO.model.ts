import { BaseDTO } from '../dto/baseDTO.model';
export interface TraceableConfigurationUpperLevelAuditTrailRequestDTO extends BaseDTO {
    businessUnit?: string;
    ulSerialNumber?: string;
    ulRev?: number;
    ulPartNumber?: string;
    ulsn?: number;
}