import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindFormAssetNumberRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    toolNumDesc?: string;
    gtype?: string;
    stockRoom?: string;
    partNumber?: string;
    category?: string;
    location?: string;
    calStandard?: string;
    manufacturerSn?: string;
    rangeNum?: string;
    vnumber?: string;
    owningOrganization?: string;
    toolFamily?: string;
    statusList?: string[];
    requestingEmployee?: string;
    isForTransfer?: boolean;
}