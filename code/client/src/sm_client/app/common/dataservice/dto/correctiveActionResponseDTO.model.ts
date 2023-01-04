import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
import { CaTypeHist } from '../domain/caTypeHist.model';
import { CaLinkedDocuments } from '../domain/caLinkedDocuments.model';
import { CaCategory } from '../domain/caCategory.model';
import { GCategory } from '../domain/gCategory.model';

export interface CorrectiveActionResponseDTO extends BaseDTO {
    caResults?: Correct;
    recordAlreadyLocked?: boolean;
    caTypes?: CaTypeHist;
    caDocuments?: CaLinkedDocuments[];
    CaCategories?: CaCategory[];
    gcategories?: GCategory[];
}