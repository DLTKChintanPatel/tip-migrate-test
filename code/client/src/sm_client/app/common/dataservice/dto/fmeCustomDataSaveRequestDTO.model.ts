import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
export interface FmeCustomDataSaveRequestDTO extends BaseRequestDTO {
    customElementsData?: CustomElementDataDTO[];
    loginId?: string;
    fmesn?: number;
    screenName?: string;
    businessUnit?: string;
}