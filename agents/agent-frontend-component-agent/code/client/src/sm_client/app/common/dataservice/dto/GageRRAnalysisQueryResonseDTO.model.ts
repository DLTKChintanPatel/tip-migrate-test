import { BaseDTO } from "./baseDTO.model";
import { GageRRAnalysisObjDTO } from "./gageRRAnalysisObjDTO.model";

export interface GageRRAnalysisQueryResponseDTO extends BaseDTO {
    gageRRAnalysisList?: GageRRAnalysisObjDTO[];
}