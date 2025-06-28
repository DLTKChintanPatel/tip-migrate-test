import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface AmCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    amsn?: number;
    screenName?: string;
    businessUnit?: string;
}