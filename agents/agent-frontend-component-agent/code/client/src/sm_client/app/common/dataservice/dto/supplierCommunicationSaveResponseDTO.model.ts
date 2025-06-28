import { BaseDTO } from '../dto/baseDTO.model';
import { SrVendorLetterQm } from '../domain/srVendorLetterQm.model';
import { SrVendorLetter } from '../domain/srVendorLetter.model';
export interface SupplierCommunicationSaveResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    letterSetupQm?: SrVendorLetterQm;
    letterSetup?: SrVendorLetter;
}