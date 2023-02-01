import { RequestDTO } from '../dto/requestDTO.model';
import { GageRRAnalysisObj } from '../dto/gageRRAnalysisObj.model';
import { GtRrDetailsResultsDTO } from '../dto/gtRrDetailsResultsDTO.model';
export interface GtRRValuesDTO extends RequestDTO {
    header?: GageRRAnalysisObj;
    details?: GtRrDetailsResultsDTO[];
    message?: string;
}