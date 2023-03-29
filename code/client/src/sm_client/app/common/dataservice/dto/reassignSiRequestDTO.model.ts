import { SiBaseDTO } from '../dto/siBaseDTO.model';
export interface ReassignSiRequestDTO extends SiBaseDTO {
    supplierNumber?: string;
    newSiWhoResp?: string;
    isSupplier?: boolean;
}