import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TraceableConfigCustomDataRequestDTO extends BaseRequestDTO {
    ulsn?: number;
    ulRev?: number;
    screenName?: string;
    upperLevelElementIdList?: number[];
    lowerLevelElementIdList?: number[];
}