import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpSkipLotAuditTrailRequestDTO extends BaseRequestDTO {
    ipSkipLotPk?: number;
    businessUnit?: string;
}
