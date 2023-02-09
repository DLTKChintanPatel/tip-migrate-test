import { CaCustomElementDataDTO } from '../dto/caCustomElementDataDTO.model';
export interface CaCustomDataSaveRequestDTO {
    customElementsData?: CaCustomElementDataDTO[];
    loginId?: string;
    casn?: number;
    caLetter?: string;
    screenName?: string;
    businessUnit?: string;
}