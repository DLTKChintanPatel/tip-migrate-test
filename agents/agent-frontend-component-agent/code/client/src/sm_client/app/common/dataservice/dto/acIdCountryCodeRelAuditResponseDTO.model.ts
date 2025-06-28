import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdCountryCodeRelAuditDTO } from '../dto/acIdCountryCodeRelAuditDTO.model';
export interface AcIdCountryCodeRelAuditResponseDTO extends BaseDTO {
    acIdCountryCodeRelAuditList?: AcIdCountryCodeRelAuditDTO[];
}