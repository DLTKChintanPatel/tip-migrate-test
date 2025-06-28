import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
export interface CustomElementTraceableConfigReqDTO extends BaseRequestDTO {
    customElementsData?: CustomElementDataDTO[];
    loginId?: string;
    ulsn?: number;
    ulRev?: number;
    screenName?: string;
}