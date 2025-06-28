import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpCheckSkipLotRecordRequestDTO extends BaseRequestDTO {
    partGroup?: string;
    partNumber?: string;
    partRevision?: string;
    operationCode?: string;
}