import { BaseDTO } from '../dto/baseDTO.model';
import { ProcessCapabilityDTO } from '../dto/processCapabilityDTO.model';
export interface SupplierProcessCapabilityListResponseDTO extends BaseDTO {
    supplierProcessCapability?: ProcessCapabilityDTO[];
}