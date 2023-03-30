import { BaseDTO } from '../dto/baseDTO.model';
import { CaSuprecPopHeader } from '../domain/caSuprecPopHeader.model';
import { CaSuprecPopHeaderAudit } from '../domain/caSuprecPopHeaderAudit.model';
import { CaSuprecPopDetailDTO } from '../dto/caSuprecPopDetailDTO.model';
import { CaSuprecPopDetailAudit } from '../domain/caSuprecPopDetailAudit.model';
import { SupplierRecoveryDocTypeResponseDTO } from '../dto/supplierRecoveryDocTypeResponseDTO.model';
export interface CaSupplierRecoveryDataDTO extends BaseDTO {
    caSupplierRecoveryPopupHeaderData?: CaSuprecPopHeader;
    caSupplierRecoveryPopupHeaderAuditData?: CaSuprecPopHeaderAudit[];
    caSupplierRecoveryPopupDetailData?: CaSuprecPopDetailDTO[];
    caSupplierRecoveryPopupDetailAuditData?: CaSuprecPopDetailAudit[];
    documentTypeList?: SupplierRecoveryDocTypeResponseDTO[];
}