import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaLinkedDocumentsRequestDTO } from '../domain/caLinkedDocumentsRequestDTO.model';
export interface CaLinkedDocumentUpdateRequestDTO extends BaseRequestDTO {
    linkedDocument?: CaLinkedDocumentsRequestDTO;
    businessUnit?: string;
}