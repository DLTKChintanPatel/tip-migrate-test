import { BaseDTO } from '../dto/baseDTO.model';
import { ProcessCapabilityDTO } from '../dto/processCapabilityDTO.model';
export interface ProcessCapabilityUpdateResponseDTO extends BaseDTO {
    success?: boolean;
    supplierProcessCapabilities?: ProcessCapabilityDTO[];
}