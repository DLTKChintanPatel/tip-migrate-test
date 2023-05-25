import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TraceableIndenturedTreeView } from '../dto/traceableIndenturedTreeView.model';
import { SnUpperLevelDTO } from '../dto/snUpperLevelDTO.model';
export interface TraceableConfigurationReportRequestDTO extends BaseRequestDTO {
    traceableIndenturedTreeView?: TraceableIndenturedTreeView[];
    upperLevelRecord?: SnUpperLevelDTO;
    selectedIndenturedRecord?: TraceableIndenturedTreeView;
    generateCH?: boolean;
    generateCA?: boolean;
    generateIP?: boolean;
    generateNC?: boolean;
    generateRI?: boolean;
    includeBatchData?: boolean;
    includeInstructions?: boolean;
    includeTimeCharges?: boolean;
    lowerLevelCustomElementIds?: number[];
    upperLevelCustomElementIds?: number[];
    includeWoTravelerReport?: boolean;
    printRelatedAttachments?: boolean;
    printRelatedAttachmentsAndLinkedDm?: boolean;
}