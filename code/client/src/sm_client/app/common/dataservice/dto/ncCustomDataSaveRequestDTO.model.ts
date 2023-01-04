import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface NcCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    ncsn?: number;
    ncLetter?: string;
    ncLine?: number;
    screenName?: string;
    businessUnit?: string;
}