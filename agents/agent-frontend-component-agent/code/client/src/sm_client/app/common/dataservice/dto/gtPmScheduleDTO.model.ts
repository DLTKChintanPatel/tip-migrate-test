import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtPmScheduleDTO extends BaseRequestDTO {
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    toolNum?: string;
    toolNumDesc?: string;
    category?: string;
    location?: string;
    gtStatusCode?: string;
    commRefNum?: string;
    workCenter?: string;
    locationCode?: string;
    gtype?: string;
    stockRoom?: string;
    useToolFilter?: boolean;
    filterArticle?: boolean;
    filterWeekly?: boolean;
    filterMonthly?: boolean;
    filterQuarterly?: boolean;
    filterSemiAnnual?: boolean;
    filterAnnual?: boolean;
    filterUses?: boolean;
    filterInterval?: boolean;
    reportSelection?: string;
    reportOption?: string;
    orderBy?: string;
    isReportTypePDF?: boolean;
}