import { CaLinkedDocuments } from '../domain/caLinkedDocuments.model';
export interface CaLinkedDocumentsRequestDTO extends CaLinkedDocuments {
    ncLetters?: string[];
}