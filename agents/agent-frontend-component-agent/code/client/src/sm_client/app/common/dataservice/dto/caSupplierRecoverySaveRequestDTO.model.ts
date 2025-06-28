import { CaSuprecPopHeader } from '../domain/caSuprecPopHeader.model';
import { CaSuprecPopDetailDTO } from '../dto/caSuprecPopDetailDTO.model';
export interface caSupplierRecoverySaveRequestDTO {
    caSupplierRecoveryPopupData?: CaSuprecPopHeader;
    supplierRecoveryDetailRecord?: CaSuprecPopDetailDTO;
    casn?: number;
    caLetter?: string;
    businessUnit?: string;
    isDeleting?: boolean;
    isItemRemarksModified?: boolean;
    isSummaryRemarksModified?: boolean;
    summaryRemarks?: string;
    itemSpecificRemarks?: string;
}