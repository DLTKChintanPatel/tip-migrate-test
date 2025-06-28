import { BaseRequestDTO } from "../dto/baseRequestDTO.model";

export interface GtMasterReportRequestDTO extends BaseRequestDTO {
    toolNum?: string;
    reportOption?: string;
    showSqlQueryOnReport?: boolean;
    toolNumList?: string[];
}