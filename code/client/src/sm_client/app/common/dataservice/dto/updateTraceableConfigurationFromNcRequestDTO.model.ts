import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpdateTraceableConfigurationFromNcRequestDTO extends BaseRequestDTO {
    ulsn?: number;
    ulRev?: number;
    subAssyPartNumber?: string;
    subAssySerialNumber?: string;
    replacePartNumber?: string;
    replaceSerialNumber?: string;
    ncsn?: number;
    ncType?: string;
    ncTypeRev?: number;
    ncBusinessUnit?: string;
    updateOption?: string;
}