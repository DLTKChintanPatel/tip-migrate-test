import { DmCustomersDTO } from "./dmCustomersDTO.model";
import { DmSupplierDTO } from "./dmSupplierDTO.model";

export interface DmDocumentRequestDTO {
    supplierNumber?: string;
    siteCode?: string;
    businessUnit?: string;
    dmsn?: number;
    dmStatus?: string;
    assignTo?: string;
    byPassSecondary?: boolean;
    byPassParent?: boolean;
    childCheckConfirmed?: boolean;
    byPassUpdateChild?: string;
    useSystemCalculatedDate?: string;
    reqLevel?: number;
    suppliers?: DmSupplierDTO[];
    customers?: DmCustomersDTO[];
    childWarningAcknowledged?: boolean;
}