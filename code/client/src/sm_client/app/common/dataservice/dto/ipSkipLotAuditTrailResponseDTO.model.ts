import { BaseDTO } from '../dto/baseDTO.model';
import { IpSkipLotAudit } from '../domain/ipSkipLotAudit.model';
export interface IpSkipLotAuditTrailResponseDTO extends BaseDTO {
    ipSkipLotAuditTrailList?: IpSkipLotAudit[];
}