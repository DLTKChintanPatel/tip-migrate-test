import { BaseDTO } from '../dto/baseDTO.model';
import { ApprovalGroupSuppRelDTO } from '../dto/approvalGroupSuppRelDTO.model';
export interface ApprovalGroupSuppRelResponseDTO extends BaseDTO {
    approvalGroupSupplierAccessList?: ApprovalGroupSuppRelDTO[];
}