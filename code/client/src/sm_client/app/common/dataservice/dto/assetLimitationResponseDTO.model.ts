import { BaseDTO } from './baseDTO.model';

export interface AssetLimitationResponseDTO extends BaseDTO {
    toolLimitationCode?: string;
    toolLimitationDesc?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    dateRevised?: string;
}