import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GageRrAnalysisReportRequestDTO extends BaseRequestDTO{
    gtrrsn: number;
    showSqlQueryOnReport: boolean;
}