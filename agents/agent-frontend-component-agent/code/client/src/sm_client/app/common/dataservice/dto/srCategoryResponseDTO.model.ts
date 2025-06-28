import { BaseDTO } from '../dto/baseDTO.model';
import { SrSetup } from '../domain/srSetup.model';
import { SrDelScale } from '../domain/srDelScale.model';
import { SrNcScale } from '../domain/srNcScale.model';
import { SrPoScale } from '../domain/srPoScale.model';
import { SrQicWeights } from '../domain/srQicWeights.model';
import { SrQICCodes } from '../domain/srQICCodes.model';
import { GDispositionCodeResponseDTO } from '../dto/gDispositionCodeResponseDTO.model';
import { SrSetupHist } from '../domain/srSetupHist.model';
export interface SrCategoryResponseDTO extends BaseDTO {
    supplierCategory?: SrSetup;
    srCategoryComment?: string;
    deliveryScale?: SrDelScale[];
    ncScale?: SrNcScale[];
    srPoScale?: SrPoScale[];
    srQicWeights?: SrQicWeights[];
    srQicCodes?: SrQICCodes[];
    dispositionCodes?: GDispositionCodeResponseDTO[];
    supplierCategoryHist?: SrSetupHist[];
}