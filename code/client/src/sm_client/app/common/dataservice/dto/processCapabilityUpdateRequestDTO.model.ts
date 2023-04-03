import { ProcessCapabilityDTO } from '../dto/processCapabilityDTO.model';
export interface ProcessCapabilityUpdateRequestDTO {
    loginId?: string;
    businessUnit?: string;
    supplierNumber?: string;
    siteCode?: string;
    processCapabilities?: ProcessCapabilityDTO[];
}