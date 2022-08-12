import { BaseDTO } from '../dto/baseDTO.model';
export interface SupplierSiteCodesRequestDTO extends BaseDTO {
    supplier?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    useForReports?: string;
}