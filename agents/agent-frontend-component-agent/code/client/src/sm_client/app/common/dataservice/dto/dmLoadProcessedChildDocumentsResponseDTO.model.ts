import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface DmLoadProcessedChildDocumentsResponseDTO extends BaseDTO {
    childDocs?: DmDocument[];
}