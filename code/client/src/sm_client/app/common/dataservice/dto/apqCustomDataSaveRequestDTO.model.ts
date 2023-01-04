import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
export interface ApqCustomDataSaveRequestDTO extends BaseRequestDTO {
    customElementsData?: CustomElementDataDTO[];
    loginId?: string;
    apqsn?: number;
    screenName?: string;
    businessUnit?: string;
}