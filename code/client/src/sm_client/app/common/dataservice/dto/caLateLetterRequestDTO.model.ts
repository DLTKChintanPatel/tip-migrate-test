import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaLateLetterRequestDTO extends BaseRequestDTO {
    caSupplier?: string;
    siteCode?: string;
    caSupPn?: string;
    canumber?: string;
    caWhoResp?: string;
    caPn?: string;
    caContract?: string;
    caType?: string;
    caLocation?: string;
    factoryCode?: string;
    caProject?: string;
    caPriority?: string;
    caProgramcode?: string;
    includeImage?: boolean;
    actionLetter?: boolean;
    caFactoryCode?: string;
    exportType?: string;
}