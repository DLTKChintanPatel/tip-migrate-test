import { BaseDTO } from '../dto/baseDTO.model';
export interface VendorContactDTO extends BaseDTO {
    useForReports?: string;
    siteCode?: string;
    vNumber?: string;
    businessUnit?: string;
    contact1?: string;
    contact1Email?: string;
    contact1Phone?: string;
    contact2?: string;
    contact2Email?: string;
    contact2Phone?: string;
    vQualFirst?: string;
    vQualLast?: string;
    vQualEmail?: string;
}