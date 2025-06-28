import { BaseDTO } from '../dto/baseDTO.model';
export interface SupplierRecoveryDocTypeResponseDTO extends BaseDTO {
    codeId?: string;
    codeDesc?: string;
    isDefault?: string;
}