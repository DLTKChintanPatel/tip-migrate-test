import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface RiCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    risn?: number;
    screenName?: string;
    businessUnit?: string;
}