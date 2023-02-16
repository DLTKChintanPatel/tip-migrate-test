import { BaseNonconformanceDTO } from '../dto/baseNonconformanceDTO.model';
import { TraceableElementDTO } from '../dto/traceableElementDTO.model';
import { DefectDTO } from '../dto/defectDTO.model';
import { NcCustomElementDataDTO } from '../dto/ncCustomElementDataDTO.model';
export interface NonconformanceLinkedCreateRequestDTO extends BaseNonconformanceDTO {
    parentSN?: number;
    traceableElements?: TraceableElementDTO[];
    defects?: DefectDTO[];
    userAcceptedAllWarnings?: boolean;
    customElementsData?: NcCustomElementDataDTO[];
    fromModuleName?: string;
}