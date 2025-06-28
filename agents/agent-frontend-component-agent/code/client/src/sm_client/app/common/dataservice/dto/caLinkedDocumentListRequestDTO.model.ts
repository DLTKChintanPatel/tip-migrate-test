import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaLinkedDocumentListRequestDTO extends BaseRequestDTO {
    casn?: number;
    modLinkFrom?: string;
    modLinkSn?: number;
    businessUnit?: string;
}