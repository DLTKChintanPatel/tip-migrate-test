import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface ReassignNcRequestDTO extends NcBaseDTO {
    supplierNumber?: string;
    reassignComntText?: string;
    newNcWhoResp?: string;
    isSupplier?: boolean;
    ccLoginId?: string;
}