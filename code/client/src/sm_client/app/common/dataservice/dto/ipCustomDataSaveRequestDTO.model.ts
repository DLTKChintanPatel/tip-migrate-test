import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface IpCustomDataSaveRequestDTO {
    customElementsData?: NcCustomElementDataDTO[];
    loginId?: string;
    ipsn?: number;
    screenName?: string;
    businessUnit?: string;
}