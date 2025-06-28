import { GtCustomElementDataDTO } from '../dto/gtCustomElementDataDTO.model';
export interface GtCustomDataSaveRequestDTO {
    customElementsData?: GtCustomElementDataDTO[];
    loginId?: string;
    toolNum?: string;
    screenName?: string;
    businessUnit?: string;
}