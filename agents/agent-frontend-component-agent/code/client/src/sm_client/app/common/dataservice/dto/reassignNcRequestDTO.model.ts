import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface ReassignNcRequestDTO extends NcBaseDTO {
    supplierNumber?: string;
    reassignComntText?: string | null;
    newNcWhoResp?: string;
    isSupplier?: boolean;
    ccLoginId?: string;
}