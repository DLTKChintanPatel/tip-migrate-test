import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface SrCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    vnumber?: string;
    screenName?: string;
    businessUnit?: string;
}