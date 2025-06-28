import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaLinkedDocumentInsertRequestDTO extends BaseRequestDTO {
    caNumber?: string;
    caSn?: number;
    oldCaNumber?: string;
    oldCaSn?: number;
    modLinkFrom?: string;
    modLinkSn?: number;
    modLinkNum?: string;
    isMaster?: string;
    loginId?: string;
}