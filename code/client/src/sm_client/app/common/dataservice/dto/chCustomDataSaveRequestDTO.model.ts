import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface ChCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    chsn?: number;
    chLetter?: string;
    screenName?: string;
    businessUnit?: string;
}