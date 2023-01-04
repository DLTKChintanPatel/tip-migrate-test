import { BaseDTO } from "./baseDTO.model";
import { DMDocumentDTO } from './dmDocumentDTO.model';

export interface ListDMDocumentsResponseDTO extends BaseDTO {
    dmDocumentList?: (DMDocumentDTO)[];
}