import { RequestDTO } from '../dto/requestDTO.model';
export interface DashboardCountRequestDTO extends RequestDTO {
    loginid?: string;
    viewSupervised?: boolean;
    businessUnit?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}