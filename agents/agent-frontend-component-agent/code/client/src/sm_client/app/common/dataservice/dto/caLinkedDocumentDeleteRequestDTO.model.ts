import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaLinkedDocumentDeleteRequestDTO extends BaseRequestDTO {
    casn?: number;
    modLinkFrom?: string;
    modLinkSn?: number;
    businessUnit?: string;
}