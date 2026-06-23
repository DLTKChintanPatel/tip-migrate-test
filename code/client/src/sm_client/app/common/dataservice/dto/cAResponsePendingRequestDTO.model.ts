import { Correct } from '../domain/correct.model';
export interface CAResponsePendingRequestDTO {
    correct?: Correct;
    caType?: string[];
    caStatus?: string[];
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    isIsReportTypePDF?: boolean;
    reportOptionResponse?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}