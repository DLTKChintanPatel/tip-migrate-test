import { BaseDTO } from './baseDTO.model';
import { SupplierCommunicationMemo } from '../domain/supplierCommunicationMemo.model';
import { SrVendorLetterQm } from '../domain/srVendorLetterQm.model';
export interface SupplierCommunicationDetailResponseDTO extends BaseDTO {
    memoText?: SupplierCommunicationMemo;
    letterSetupQm?: SrVendorLetterQm;
}