import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { MaterialAllocationDTO } from '../dto/materialAllocationDTO.model';
import { MaterialExpirSupOverrideDTO } from '../dto/materialExpirSupOverrideDTO.model';
export interface CureMaterialAllocationRecordRequestDTO extends BaseRequestDTO {
    materialAllocationList?: MaterialAllocationDTO[];
    deletedList?: MaterialAllocationDTO[];
    ovenAutoclave?: string;
    elementId?: number;
    materialExpirSupOverrides?: MaterialExpirSupOverrideDTO[];
}