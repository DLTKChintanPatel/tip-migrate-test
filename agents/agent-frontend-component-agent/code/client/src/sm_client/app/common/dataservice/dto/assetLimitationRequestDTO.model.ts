import { BaseRequestDTO } from './baseRequestDTO.model';

export interface AssetLimitationRequestDTO extends BaseRequestDTO {
    toolLimitationCode?: string;
    toolLimitationDesc?: string;
    businessUnit?: string;
    rstatus?: string;
    isNew?: boolean;
}