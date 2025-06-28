import { BaseDTO } from './baseDTO.model';
import { SrVendorLetter } from '../domain/srVendorLetter.model';
export interface SupplierCommunicationResponseDTO extends BaseDTO {
    letterSetupList?: SrVendorLetter[];
}