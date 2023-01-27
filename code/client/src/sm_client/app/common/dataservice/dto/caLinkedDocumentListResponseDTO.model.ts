import { BaseDTO } from '../dto/baseDTO.model';
import { CaLinkedDocuments } from '../domain/caLinkedDocuments.model';
export interface CaLinkedDocumentListResponseDTO extends BaseDTO {
    linkedDocumentList?: CaLinkedDocuments[];
}