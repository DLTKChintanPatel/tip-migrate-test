import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
import { CaCategory } from '../domain/caCategory.model';
import { GProcessCodes } from '../domain/gProcessCodes.model';
import { GDefectLocation } from '../domain/gDefectLocation.model';
import { GCaCode } from '../domain/gCaCode.model';
import { GCauseCodes } from '../domain/gCauseCodes.model';
import { GRiskAssessmentLevel } from '../domain/gRiskAssessmentLevel.model';
import { CaLinkedDocuments } from '../domain/caLinkedDocuments.model';
import { GCategory } from '../domain/GCategory.model';
export interface CaCreateOrUpdateResponseDTO extends BaseDTO {
	gcategories: GCategory[];
    isSuccess?: boolean;
    caRecord?: Correct;
    caCategories?: CaCategory[];
    caProcessCodes?: GProcessCodes[];
    caDefectLocation?: GDefectLocation[];
    caCode?: GCaCode[];
    caCauseCodes?: GCauseCodes[];
    riskAssessmentLevels?: GRiskAssessmentLevel[];
    subtierSuppliers?: string[];
    caLinkedDocuments?: CaLinkedDocuments[];
    attachedDocumentInvalidMessage?: string;
}