import { BaseDTO } from '../dto/baseDTO.model';
import { DataSegmentSupOverride } from '../domain/dataSegmentSupOverride.model';
export interface DataSegmentOverrideResponseDTO extends BaseDTO {
    dataSegmentSupOverrideList?: DataSegmentSupOverride[];
}