import { Correct } from '../domain/correct.model';
import { CaLinkedDocumentsRequestDTO } from '../domain/caLinkedDocumentsRequestDTO.model';
export interface CaCreateOrUpdateRequestDTO {
    loginId?: string;
    isCaCreating?: boolean;
    isCaUpdating?: boolean;
    isCaDeleting?: boolean;
    userAcceptedAllWarnings?: boolean;
    businessUnit?: string;
    correct?: Correct;
    followupText?: string;
    effectivenessText?: string;
    dateExtendedComments?: string;
    modLinkNum?: string;
    initialLinkedDocuments?: CaLinkedDocumentsRequestDTO[];
    caLinkedDocumentModified?: boolean;
}