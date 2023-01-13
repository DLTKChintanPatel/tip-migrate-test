import { SrVendorLetter } from '../domain/srVendorLetter.model';
import { SupplierCommunicationMemo } from '../domain/supplierCommunicationMemo.model';
import { SrVendorLetterQm } from '../domain/srVendorLetterQm.model';
export interface SupplierCommunicationSaveRequestDTO {
    letterSetup?: SrVendorLetter;
    businessUnit?: string;
    loginId?: string;
    databaseType?: string;
    memoText?: SupplierCommunicationMemo;
    letterSetupQm?: SrVendorLetterQm;
}