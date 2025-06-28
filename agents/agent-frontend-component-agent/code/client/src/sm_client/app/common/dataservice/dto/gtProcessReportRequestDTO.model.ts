import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtProcessReportRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    reportOption?: string;
    measurements?: string;
    includeDetailedMeasurement?: boolean;
    includeInspectionCriteria?: boolean;
    includeImageOnHeader?: boolean;
    printRelatedAttachments?: boolean;
    showSqlQueryOnReport?: boolean;
    printResGrpBoxBeforeInspectionCriteria?: boolean;
    toolNumList?: string[];
    calType?: string;
    gtsn?: number;
    gtsnList?: number[];
    previewCriteria?: boolean;
    toolsType?: string;
}