import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
export interface RskCustomDataSaveRequestDTO extends BaseRequestDTO {
    customElementsData?: CustomElementDataDTO[];
    loginId?: string;
    rsksn?: number;
    screenName?: string;
    businessUnit?: string;
}