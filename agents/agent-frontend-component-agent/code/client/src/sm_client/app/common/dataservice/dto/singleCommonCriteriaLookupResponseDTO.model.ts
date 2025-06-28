import { BaseDTO } from '../dto/baseDTO.model';
export interface SingleCommonCriteriaLookupResponseDTO extends BaseDTO {
    critCode?: string;
    critRev?: number;
    critDesc?: string;
    originatingBusinessUnit?: string;
    measurementRequired?: boolean;
    specMin?: number;
    specMax?: number;
    target?: number;
    instructionsMTSN?: number;
    skillLevel?: string;
    attachmentGrp?: number;
    measurementType?: string;
    toleranceType?: string;
    preloadQtyType?: string;
    numberRowsPerPiece?: number;
    attachmentGrpViewable?: number;
    sampleSize?: number;
}