import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpSkipLotListRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    operationCode?: string;
    partRevision?: string;
    partGroup?: string;
    lotsSkipped?: number;
    currentSkipped?: number;
    qualLotsReq?: number;
    qualLotsCompl?: number;
    overrideDays?: number;
    lastSkipDate?: string;
    lastInspection?: string;
}