import { BaseDTO } from '../dto/baseDTO.model';
export interface PartNumberResponseDTO extends BaseDTO {
    businessUnit?: string;
    poNumber?: string;
    poLine?: number;
    partNumber?: string;
    mfgPartNumber?: string;
    partDesc?: string;
    supplier?: string;
    siteCode?: string;
    commRefNum?: string;
    partRevision?: string;
    mslLevel?: string;
    partBuyer?: string;
    traceBySerialNumber?: string;
    traceByLotCode?: string;
    traceByHeatCode?: string;
    traceByDateCode?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
}