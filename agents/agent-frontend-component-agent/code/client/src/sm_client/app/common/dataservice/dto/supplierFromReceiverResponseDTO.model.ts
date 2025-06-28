import { BaseDTO } from '../dto/baseDTO.model';
export interface SupplierFromReceiverResponseDTO extends BaseDTO {
    supplier?: string;
    siteCode?: string;
}