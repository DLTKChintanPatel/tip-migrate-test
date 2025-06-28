import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface DmCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    dmsn?: number;
    screenName?: string;
    businessUnit?: string;
}