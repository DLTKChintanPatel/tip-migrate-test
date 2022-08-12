import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
import { CaCategory } from '../domain/caCategory.model';
import { GProcessCodes } from '../domain/gProcessCodes.model';
import { GDefectLocation } from '../domain/gDefectLocation.model';
import { GCaCode } from '../domain/gCaCode.model';
import { GCauseCodes } from '../domain/gCauseCodes.model';
import { GRiskAssessmentLevel } from '../domain/gRiskAssessmentLevel.model';
import { CaLinkedDocuments } from '../domain/caLinkedDocuments.model';
export interface CaCreateOrUpdateResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    caRecord?: Correct;
    CaCategories?: CaCategory[];
    caProcessCodes?: GProcessCodes[];
    caDefectLocation?: GDefectLocation[];
    caCode?: GCaCode[];
    caCauseCodes?: GCauseCodes[];
    riskAssessmentLevels?: GRiskAssessmentLevel[];
    subtierSuppliers?: string[];
    caLinkedDocuments?: CaLinkedDocuments[];
    attachedDocumentInvalidMessage?: string;
}