import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
export interface CustomDataSaveRequestDTO extends BaseRequestDTO {
    customElementsData?: CustomElementDataDTO[];
    loginId?: string;
    moduleSn?: number;
    screenName?: string;
}